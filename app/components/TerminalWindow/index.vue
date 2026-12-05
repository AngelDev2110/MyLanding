<template>
  <div class="terminal" :class="seasonClass">
    <div class="terminal__bar">
      <span class="terminal__dots" aria-hidden="true">
        <span class="terminal__dot" />
        <span class="terminal__dot" />
        <span class="terminal__dot" />
      </span>
      <slot name="bar" />
      <span class="terminal__title">{{ props.title }}</span>
      <span v-if="hasBarMark" class="terminal__season-mark" aria-hidden="true">
        <svg
          v-if="seasonId === 'christmas'"
          viewBox="0 0 16 16"
          width="12"
          height="12"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
        >
          <path d="M8 2v12M2.8 5l10.4 6M13.2 5L2.8 11" />
        </svg>
        <svg
          v-else-if="seasonId === 'valentines'"
          viewBox="0 0 16 16"
          width="11"
          height="11"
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
        <template v-else-if="seasonId === 'new-year'">
          <svg
            viewBox="0 0 16 16"
            width="11"
            height="11"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M8 1.5l1.6 4.9L14.5 8l-4.9 1.6L8 14.5l-1.6-4.9L1.5 8l4.9-1.6z" />
          </svg>
          <span>v{{ seasonYear }}</span>
        </template>
        <span v-else-if="seasonId === 'programmer-day'">[0x100]</span>
        <template v-else-if="seasonId === 'birthday'">
          <svg
            viewBox="0 0 16 16"
            width="11"
            height="11"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M8 1.5l1.6 4.9L14.5 8l-4.9 1.6L8 14.5l-1.6-4.9L1.5 8l4.9-1.6z" />
          </svg>
          <span>uptime++</span>
        </template>
      </span>
    </div>
    <div class="terminal__body">
      <svg
        v-if="seasonId === 'halloween'"
        class="terminal__web"
        viewBox="0 0 48 48"
        width="44"
        height="44"
        fill="none"
        stroke="currentColor"
        stroke-width="1"
        aria-hidden="true"
      >
        <path d="M48 0L0 0M48 0L48 48M48 0L12 36M48 0L27 45M48 0L3 21" />
        <path
          d="M36 0Q35 11 48 12M24 0Q22 22 48 24M11 0Q10 34 48 37"
        />
      </svg>
      <div
        v-else-if="seasonId === 'dia-de-muertos'"
        class="terminal__picado"
        aria-hidden="true"
      />
      <slot />
    </div>
  </div>
</template>

<script lang="ts" setup>
// Imports
import type { Props } from "./TerminalWindow.d.ts";

// Component Options

// Props and Emits
const props = defineProps<Props>();

// Composition API Helpers
const { activeSeason, seasonYear } = useSeason();

// Reactive Variables

// Computed Properties
const seasonId = computed(() => activeSeason.value?.id ?? null);
const hasBarMark = computed(
  () =>
    seasonId.value !== null &&
    seasonId.value !== "halloween" &&
    seasonId.value !== "dia-de-muertos",
);
const seasonClass = computed(() =>
  seasonId.value ? `terminal--${seasonId.value}` : undefined,
);

// Watchers

// Lifecycle Hooks

// Methods
</script>

<style lang="sass" scoped>
.terminal
  background: $dark-navy
  border: 1px solid accent-alpha(0.22)
  border-radius: 14px
  overflow: hidden
  box-shadow: 0 24px 60px rgba($black, 0.5)
  text-align: left

.terminal__bar
  display: flex
  align-items: center
  padding: 12px 16px
  background: accent-alpha(0.05)
  border-bottom: 1px solid accent-alpha(0.12)

// Monochrome amber window controls: same phosphor as the text, no macOS colors
.terminal__dots
  display: inline-flex
  gap: 6px
  flex-shrink: 0

.terminal__dot
  width: 10px
  height: 10px
  border-radius: 50%
  border: 1.5px solid accent-alpha(0.55)
  &:first-child
    background: accent-alpha(0.55)

.terminal__title
  font-family: $font-mono
  font-size: 0.72rem
  color: $text-muted
  margin-left: 14px
  letter-spacing: 0.04em

.terminal__body
  position: relative
  padding: 20px 20px 24px
  @media (min-width: $bp-sm)
    padding: 24px 28px 28px
  display: flex
  flex-direction: column
  gap: 14px
  &::after
    content: ''
    position: absolute
    inset: 0
    pointer-events: none
    background: repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 0 1px, transparent 1px 3px)

:slotted(.terminal__line)
  font-family: $font-mono
  font-size: 0.95rem
  display: flex
  align-items: baseline
  gap: 10px
  margin: 0

:slotted(.terminal__prompt)
  color: $accent
  font-weight: 700
  user-select: none
  text-shadow: 0 0 8px accent-alpha(0.45)

:slotted(.terminal__cmd)
  color: $white

:slotted(.terminal__output)
  font-family: $font-mono
  font-size: 0.95rem
  color: $accent
  margin: 0
  text-shadow: 0 0 8px accent-alpha(0.45)

.terminal__season-mark
  display: inline-flex
  align-items: center
  gap: 5px
  margin-left: 10px
  font-family: $font-mono
  font-size: 0.68rem
  line-height: 1
  letter-spacing: 0.04em
  color: accent-alpha(0.8)
  user-select: none
  flex-shrink: 0

.terminal__web
  position: absolute
  top: 0
  right: 0
  color: accent-alpha(0.32)
  pointer-events: none

.terminal__picado
  position: absolute
  top: 0
  left: 0
  right: 0
  height: 6px
  pointer-events: none
  opacity: 0.34
  background-image: repeating-linear-gradient(135deg, $accent 0 4px, transparent 4px 8px), repeating-linear-gradient(-135deg, $accent 0 4px, transparent 4px 8px)
  background-size: 16px 6px
  mask-image: linear-gradient(to bottom, #000 0, #000 3px, transparent 6px)

// Christmas is the one exception to the monochrome bar dots: warm, desaturated holiday LEDs
.terminal--christmas
  .terminal__dot
    &:nth-child(1)
      border-color: rgba(#e57373, 0.85)
      background: rgba(#e57373, 0.72)
    &:nth-child(2)
      border-color: rgba(#6ec690, 0.85)
      background: rgba(#6ec690, 0.65)
    &:nth-child(3)
      border-color: rgba(#f2c97d, 0.9)
      background: rgba(#f2c97d, 0.7)

@media (forced-colors: active)
  .terminal__web,
  .terminal__picado
    display: none
</style>
