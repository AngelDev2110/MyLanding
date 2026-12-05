<template>
  <footer class="footer">
    <p class="footer__line">
      <span>{{ builtText }}</span>
      <span class="footer__sep" aria-hidden="true">·</span>
      <span>
        {{ $t("footer.stats") }}
        <a
          :href="WAKATIME_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="footer__link"
        >
          WakaTime
          <AppIcon name="arrow-up-right" :size="12" />
          <span class="sr-only">({{ $t("contact.newTab") }})</span>
        </a>
      </span>
      <template v-if="detectedSeason">
        <span class="footer__sep" aria-hidden="true">·</span>
        <button
          type="button"
          class="footer__toggle"
          @click="toggleDecorations"
        >
          {{ toggleLabel }}
        </button>
      </template>
    </p>
  </footer>
</template>

<script lang="ts" setup>
// Imports
import { WAKATIME_URL } from "./constants";

// Component Options

// Props and Emits

// Composition API Helpers
const { t } = useI18n();
const { detectedSeason, activeSeason, enabled, seasonYear, toggleDecorations } =
  useSeason();

// Reactive Variables

// Computed Properties
const builtText = computed(() => {
  const season = activeSeason.value;
  if (season?.hasFooterBuilt) {
    return t(`seasons.${season.id}.footerBuilt`, { year: seasonYear.value });
  }
  return t("footer.built");
});

const toggleLabel = computed(() => {
  if (!detectedSeason.value) return "";
  const name = t(`seasons.${detectedSeason.value.id}.name`);
  return t(enabled.value ? "seasons.toggleHide" : "seasons.toggleShow", {
    name,
  });
});

// Watchers

// Lifecycle Hooks

// Methods
</script>

<style lang="sass" scoped>
// A footnote to the Contact terminal: same surface, no rule, so the page still ends on the prompt
.footer
  background: $surface
  padding: 0 20px 32px

.footer__line
  display: flex
  flex-direction: column
  align-items: center
  gap: 4px 12px
  margin: 0
  font-family: $font-mono
  font-size: 0.72rem
  color: $gray-600
  text-align: center
  letter-spacing: 0.04em
  @media (min-width: $bp-md)
    flex-direction: row
    justify-content: center

.footer__sep
  display: none
  @media (min-width: $bp-md)
    display: inline

.footer__link,
.footer__toggle
  position: relative
  display: inline-flex
  align-items: center
  gap: 3px
  // The 0.72rem footnote stays small; an invisible pad brings the target to 44px
  &::after
    content: ''
    position: absolute
    inset: -16px -6px
  color: $text-muted
  text-decoration: underline
  text-decoration-color: accent-alpha(0.35)
  text-underline-offset: 3px
  white-space: nowrap
  transition: color $transition-fast, text-decoration-color $transition-fast
  &:hover,
  &:focus-visible
    color: $accent
    text-decoration-color: $accent

.footer__toggle
  padding: 0
  background: none
  border: none
  font: inherit
  letter-spacing: inherit
  cursor: pointer
</style>
