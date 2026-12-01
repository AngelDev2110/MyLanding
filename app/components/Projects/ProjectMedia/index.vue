<template>
  <div
    ref="containerRef"
    class="project-media"
    :style="mediaStyle"
  >
    <img
      v-if="props.image"
      :src="`/img/${props.image}`"
      :alt="$t('projects.screenshotAlt', { title: props.title })"
      width="1200"
      height="675"
      loading="lazy"
      decoding="async"
      class="project-media__poster"
    />

    <video
      v-if="props.video && !hasError"
      ref="videoRef"
      class="project-media__video"
      :class="{ 'project-media__video--ready': isReady }"
      v-bind="LAZY_VIDEO_ATTRS"
      :preload="shouldLoad ? 'metadata' : 'none'"
      :width="props.video.width"
      :height="props.video.height"
      muted
      loop
      playsinline
      disablepictureinpicture
      aria-hidden="true"
      tabindex="-1"
      @loadeddata="onLoadedData"
      @play="isPlaying = true"
      @pause="isPlaying = false"
      @error="onVideoError"
    >
      <template v-if="shouldLoad">
        <source
          :src="`/video/${props.video.webm}`"
          type="video/webm"
          @error="onSourceError(!props.video.mp4)"
        />
        <source
          v-if="props.video.mp4"
          :src="`/video/${props.video.mp4}`"
          type="video/mp4"
          @error="onSourceError(true)"
        />
      </template>
    </video>

    <button
      v-if="props.video && !hasError"
      type="button"
      class="project-media__toggle"
      @click.stop="togglePlayback"
    >
      <AppIcon :name="isPlaying ? 'pause' : 'play'" :size="14" />
      <span>{{
        isPlaying ? $t("projects.pauseDemo") : $t("projects.playDemo")
      }}</span>
      <span class="sr-only">: {{ props.title }}</span>
    </button>
  </div>
</template>

<script lang="ts" setup>
// Imports
import type { Props } from "./ProjectMedia.d.ts";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

const PRELOAD_MARGIN = "250px 0px";
const PLAYBACK_THRESHOLD = 0.25;
// Native <video loading="lazy"> (Chrome/Edge 150+) isn't in Vue's VideoHTMLAttributes yet
const LAZY_VIDEO_ATTRS = { loading: "lazy" } as Record<string, string>;

// Component Options

// Props and Emits
const props = defineProps<Props>();

// Composition API Helpers

// Reactive Variables
const containerRef = ref<HTMLElement | null>(null);
const videoRef = ref<HTMLVideoElement | null>(null);
const shouldLoad = ref(false);
const isReady = ref(false);
const isPlaying = ref(false);
const hasError = ref(false);

let hasLoaded = false;
let isInView = false;
let userPaused = false;
let userRequestedPlay = false;
let autoPlayAllowed = false;
let preloadObserver: IntersectionObserver | null = null;
let playbackObserver: IntersectionObserver | null = null;
let motionQuery: MediaQueryList | null = null;

// Computed Properties
const mediaStyle = computed(() =>
  props.video
    ? { aspectRatio: `${props.video.width} / ${props.video.height}` }
    : undefined,
);

// Watchers

// Lifecycle Hooks
onMounted(() => {
  if (!props.video || !containerRef.value || !videoRef.value) return;

  // Vue SSR hydration may not sync the DOM muted property, which blocks silent autoplay
  videoRef.value.muted = true;

  const canPlayWebm = Boolean(
    videoRef.value.canPlayType('video/webm; codecs="vp9"') ||
      videoRef.value.canPlayType("video/webm"),
  );
  const canPlayMp4 = Boolean(
    props.video.mp4 && videoRef.value.canPlayType("video/mp4"),
  );
  if (!canPlayWebm && !canPlayMp4) {
    hasError.value = true;
    return;
  }

  motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  autoPlayAllowed = !motionQuery.matches && !isDataConstrained();
  motionQuery.addEventListener("change", onMotionChange);
  document.addEventListener("visibilitychange", onVisibilityChange);

  if (!("IntersectionObserver" in window)) return;

  preloadObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (autoPlayAllowed && !hasLoaded) {
          loadVideo();
        }
        if (hasLoaded) {
          preloadObserver?.unobserve(entry.target);
        }
      }
    },
    { rootMargin: PRELOAD_MARGIN },
  );

  playbackObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        isInView = entry.isIntersecting;
        if (isInView) {
          if (!userPaused && (autoPlayAllowed || userRequestedPlay)) {
            ensureLoadedAndPlay();
          }
        } else {
          videoRef.value?.pause();
        }
      }
    },
    { threshold: PLAYBACK_THRESHOLD },
  );

  preloadObserver.observe(containerRef.value);
  playbackObserver.observe(containerRef.value);
});

onBeforeUnmount(() => {
  preloadObserver?.disconnect();
  playbackObserver?.disconnect();
  motionQuery?.removeEventListener("change", onMotionChange);
  document.removeEventListener("visibilitychange", onVisibilityChange);
});

// Methods
function isDataConstrained(): boolean {
  const conn = (
    navigator as Navigator & { connection?: NetworkInformationLike }
  ).connection;
  if (!conn) return false;
  return (
    Boolean(conn.saveData) ||
    conn.effectiveType === "slow-2g" ||
    conn.effectiveType === "2g"
  );
}

async function loadVideo() {
  if (hasLoaded || hasError.value) return;
  hasLoaded = true;
  shouldLoad.value = true;
  await nextTick();
  videoRef.value?.load();
}

function safePlay() {
  const video = videoRef.value;
  if (!video || hasError.value) return;
  video.muted = true;
  video.play().catch(() => {});
}

async function ensureLoadedAndPlay() {
  if (!hasLoaded) await loadVideo();
  if (isInView && !document.hidden && !userPaused) {
    safePlay();
  }
}

async function togglePlayback() {
  const video = videoRef.value;
  if (!video || hasError.value) return;

  if (!video.paused) {
    userPaused = true;
    video.pause();
    return;
  }

  userPaused = false;
  userRequestedPlay = true;
  if (!hasLoaded) await loadVideo();
  safePlay();
}

function onLoadedData() {
  isReady.value = true;
}

function onSourceError(isFallback: boolean) {
  if (isFallback) hasError.value = true;
}

function onVideoError() {
  hasError.value = true;
}

function onMotionChange(event: MediaQueryListEvent) {
  autoPlayAllowed = !event.matches && !isDataConstrained();
  if (event.matches && !userRequestedPlay) {
    videoRef.value?.pause();
  } else if (autoPlayAllowed && isInView && !userPaused && !document.hidden) {
    ensureLoadedAndPlay();
  }
}

function onVisibilityChange() {
  if (document.hidden) {
    videoRef.value?.pause();
  } else if (
    isInView &&
    !userPaused &&
    (autoPlayAllowed || userRequestedPlay)
  ) {
    ensureLoadedAndPlay();
  }
}
</script>

<style lang="sass" scoped>
.project-media
  position: relative
  aspect-ratio: 16 / 9
  background: $surface-2
  border-radius: 8px
  overflow: hidden
  border: 1px solid $border

  &__poster,
  &__video
    width: 100%
    height: 100%
    object-fit: cover
    object-position: top left
    display: block

  &__video
    position: absolute
    inset: 0
    opacity: 0
    pointer-events: none
    &--ready
      opacity: 1
    @media (prefers-reduced-motion: no-preference)
      transition: opacity $transition-fast

  // Sits above the card's stretched link so playback can be toggled without navigating
  &__toggle
    position: absolute
    right: 12px
    bottom: 12px
    z-index: 2
    display: inline-flex
    align-items: center
    gap: 6px
    min-height: 44px
    min-width: 44px
    padding: 0 14px
    border-radius: 6px
    border: 1px solid rgba($accent, 0.4)
    background: rgba($dark-navy, 0.88)
    color: $white
    font-family: $font-mono
    font-size: 0.78rem
    line-height: 1
    cursor: pointer
    transition: color $transition-fast, border-color $transition-fast, background-color $transition-fast
    &:hover,
    &:focus-visible
      color: $accent
      border-color: $accent
      background: $dark-navy
</style>
