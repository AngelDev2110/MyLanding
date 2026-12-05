<template>
  <Transition name="greeting">
    <aside
      v-if="visible && activeSeason"
      class="greeting"
      role="region"
      :aria-label="greetingTitle"
    >
      <div class="greeting__bar">
        <span class="greeting__icon" aria-hidden="true">
          <svg
            v-if="seasonId === 'christmas'"
            viewBox="0 0 16 16"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M8 2l3.8 5H9.6l3.2 4.5H3.2L6.4 7H4.2zM8 11.5V14.5" />
          </svg>
          <svg
            v-else-if="seasonId === 'halloween'"
            viewBox="0 0 16 16"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M12.5 10.5A5.5 5.5 0 0 1 5.5 3.5a5.5 5.5 0 1 0 7 7z" />
          </svg>
          <svg
            v-else-if="seasonId === 'dia-de-muertos'"
            viewBox="0 0 16 16"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linecap="round"
          >
            <circle cx="8" cy="8" r="2.1" />
            <path
              d="M8 2v2.4M8 11.6V14M2 8h2.4M11.6 8H14M3.8 3.8l1.7 1.7M10.5 10.5l1.7 1.7M12.2 3.8l-1.7 1.7M5.5 10.5l-1.7 1.7"
            />
          </svg>
          <svg
            v-else-if="seasonId === 'valentines'"
            viewBox="0 0 16 16"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              d="M8 13.5S2.5 9.8 2.5 5.9A3.1 3.1 0 0 1 8 4a3.1 3.1 0 0 1 5.5 1.9c0 3.9-5.5 7.6-5.5 7.6z"
            />
          </svg>
          <svg
            v-else-if="seasonId === 'programmer-day'"
            viewBox="0 0 16 16"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5M9 3l-2 10" />
          </svg>
          <svg
            v-else
            viewBox="0 0 16 16"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              d="M8 1.5l1.6 4.9L14.5 8l-4.9 1.6L8 14.5l-1.6-4.9L1.5 8l4.9-1.6z"
            />
          </svg>
        </span>
        <span class="greeting__path">~/{{ seasonPath }}</span>
        <button
          type="button"
          class="greeting__close"
          :aria-label="$t('seasons.dismissGreeting')"
          @click="dismissGreeting"
        >
          <AppIcon name="close" :size="14" />
        </button>
      </div>

      <div class="greeting__body">
        <p class="greeting__title">{{ greetingTitle }}</p>
        <p class="greeting__message">{{ greetingMessage }}</p>
        <button
          type="button"
          class="greeting__mute"
          @click="toggleDecorations"
        >
          {{ $t("seasons.hideDecorations") }}
        </button>
      </div>
    </aside>
  </Transition>
</template>

<script lang="ts" setup>
// Imports

// Component Options

// Props and Emits

// Composition API Helpers
const { t } = useI18n();
const {
  activeSeason,
  showGreeting,
  seasonYear,
  dismissGreeting,
  toggleDecorations,
} = useSeason();

// Reactive Variables
const mountedReady = ref(false);
let revealTimer: ReturnType<typeof setTimeout> | undefined;

// Computed Properties
const seasonId = computed(() => activeSeason.value?.id ?? null);
const visible = computed(() => mountedReady.value && showGreeting.value);

const seasonPath = computed(() => {
  if (!seasonId.value) return "";
  if (seasonId.value === "programmer-day") return "0x100";
  if (seasonId.value === "new-year") return `v${seasonYear.value}`;
  return seasonId.value;
});

const greetingTitle = computed(() =>
  seasonId.value
    ? t(`seasons.${seasonId.value}.greetingTitle`, { year: seasonYear.value })
    : "",
);

const greetingMessage = computed(() =>
  seasonId.value
    ? t(`seasons.${seasonId.value}.greetingMessage`, { year: seasonYear.value })
    : "",
);

// Watchers

// Lifecycle Hooks
onMounted(() => {
  revealTimer = setTimeout(() => {
    mountedReady.value = true;
  }, 350);
});

onUnmounted(() => {
  clearTimeout(revealTimer);
});

// Methods
</script>

<style lang="sass" scoped>
.greeting
  position: fixed
  right: 16px
  bottom: 16px
  left: 16px
  max-width: 316px
  margin-left: auto
  z-index: 90
  background: $dark-navy
  border: 1px solid accent-alpha(0.35)
  border-radius: 12px
  overflow: hidden
  box-shadow: 0 20px 50px rgba($black, 0.6)
  @media (min-width: $bp-sm)
    left: auto
    right: 24px
    bottom: 24px
    width: 316px

.greeting__bar
  display: flex
  align-items: center
  gap: 8px
  padding: 8px 10px 8px 14px
  background: accent-alpha(0.07)
  border-bottom: 1px solid accent-alpha(0.16)

.greeting__icon
  display: inline-flex
  align-items: center
  color: $accent
  filter: drop-shadow(0 0 6px accent-alpha(0.45))
  flex-shrink: 0

.greeting__path
  font-family: $font-mono
  font-size: 0.72rem
  color: $text-muted
  letter-spacing: 0.04em

.greeting__close
  position: relative
  display: inline-flex
  align-items: center
  justify-content: center
  width: 26px
  height: 26px
  margin-left: auto
  padding: 0
  background: none
  border: 1px solid transparent
  border-radius: 6px
  color: $text-muted
  cursor: pointer
  transition: color $transition-fast, border-color $transition-fast, background-color $transition-fast
  // Expands compact 26px button to a 44px touch target
  &::after
    content: ''
    position: absolute
    inset: -9px
  &:hover,
  &:focus-visible
    color: $accent
    border-color: accent-alpha(0.35)
    background: accent-alpha(0.1)

.greeting__body
  position: relative
  padding: 13px 16px 14px
  display: flex
  flex-direction: column
  gap: 6px
  &::after
    content: ''
    position: absolute
    inset: 0
    pointer-events: none
    background: repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 0 1px, transparent 1px 3px)

.greeting__title
  margin: 0
  font-family: $font-display
  font-size: 1.08rem
  font-weight: 700
  line-height: 1.2
  color: $white

.greeting__message
  margin: 0
  font-family: $font-nunito
  font-size: 0.85rem
  line-height: 1.45
  color: $text-muted

.greeting__mute
  position: relative
  align-self: flex-start
  margin-top: 4px
  padding: 0
  background: none
  border: none
  font-family: $font-mono
  font-size: 0.72rem
  letter-spacing: 0.03em
  color: $gray-600
  text-decoration: underline
  text-decoration-color: accent-alpha(0.35)
  text-underline-offset: 3px
  cursor: pointer
  transition: color $transition-fast, text-decoration-color $transition-fast
  &::after
    content: ''
    position: absolute
    inset: -12px -6px
  &:hover,
  &:focus-visible
    color: $accent
    text-decoration-color: $accent

.greeting-enter-active,
.greeting-leave-active
  transition: opacity $transition-base
  @media (prefers-reduced-motion: no-preference)
    transition: opacity $transition-base, transform $transition-base

.greeting-enter-from,
.greeting-leave-to
  opacity: 0
  @media (prefers-reduced-motion: no-preference)
    transform: translateY(12px)
</style>
