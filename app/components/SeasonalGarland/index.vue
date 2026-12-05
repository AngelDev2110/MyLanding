<template>
  <div
    class="garland"
    :class="`garland--${props.season}`"
    aria-hidden="true"
  >
    <svg
      v-if="props.season === 'christmas'"
      class="garland__strip garland__strip--christmas"
      width="100%"
      height="26"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id="garland-christmas-tile"
          width="160"
          height="26"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 1 Q40 14 80 3 Q120 14 160 1"
            fill="none"
            stroke="rgba(127, 212, 168, 0.38)"
            stroke-width="1.2"
          />
          <g class="garland__bulb garland__bulb--a">
            <rect x="25.5" y="7" width="3" height="2.5" rx="0.5" fill="#565e6a" />
            <circle cx="27" cy="14" r="6.5" fill="rgba(239, 111, 108, 0.24)" />
            <ellipse cx="27" cy="13.5" rx="2.7" ry="3.8" fill="#ef6f6c" />
            <circle cx="26.2" cy="12.2" r="0.9" fill="#ffe4e6" />
          </g>
          <g class="garland__bulb garland__bulb--b">
            <rect x="65.5" y="5" width="3" height="2.5" rx="0.5" fill="#565e6a" />
            <circle cx="67" cy="12" r="6.5" fill="rgba(127, 212, 168, 0.24)" />
            <ellipse cx="67" cy="11.5" rx="2.7" ry="3.8" fill="#7fd4a8" />
            <circle cx="66.2" cy="10.2" r="0.9" fill="#ecfdf5" />
          </g>
          <g class="garland__bulb garland__bulb--a">
            <rect x="105.5" y="7" width="3" height="2.5" rx="0.5" fill="#565e6a" />
            <circle cx="107" cy="14" r="6.5" fill="rgba(245, 204, 122, 0.26)" />
            <ellipse cx="107" cy="13.5" rx="2.7" ry="3.8" fill="#f5cc7a" />
            <circle cx="106.2" cy="12.2" r="0.9" fill="#fefce8" />
          </g>
          <g class="garland__bulb garland__bulb--b">
            <rect x="145.5" y="4" width="3" height="2.5" rx="0.5" fill="#565e6a" />
            <circle cx="147" cy="11" r="6.5" fill="rgba(147, 197, 253, 0.24)" />
            <ellipse cx="147" cy="10.5" rx="2.7" ry="3.8" fill="#93c5fd" />
            <circle cx="146.2" cy="9.2" r="0.9" fill="#eff6ff" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="26" fill="url(#garland-christmas-tile)" />
    </svg>

    <svg
      v-else-if="props.season === 'dia-de-muertos'"
      class="garland__strip"
      width="100%"
      height="24"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id="garland-picado-tile"
          width="120"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <line
            x1="0"
            y1="1"
            x2="120"
            y2="1"
            stroke="rgba(255, 159, 28, 0.45)"
            stroke-width="1"
          />
          <path
            d="M4 1h32v16l-5.3 4-5.3-4-5.4 4-5.3-4-5.3 4L4 17z M20 5.5l4.5 4.5-4.5 4.5-4.5-4.5z"
            fill="#ff9f1c"
            fill-rule="evenodd"
            opacity="0.78"
          />
          <path
            d="M44 1h32v16l-5.3 4-5.3-4-5.4 4-5.3-4-5.3 4L44 17z M60 5.5l4.5 4.5-4.5 4.5-4.5-4.5z"
            fill="#f472b6"
            fill-rule="evenodd"
            opacity="0.72"
          />
          <path
            d="M84 1h32v16l-5.3 4-5.3-4-5.4 4-5.3-4-5.3 4L84 17z M100 5.5l4.5 4.5-4.5 4.5-4.5-4.5z"
            fill="#c084fc"
            fill-rule="evenodd"
            opacity="0.72"
          />
        </pattern>
      </defs>
      <rect width="100%" height="24" fill="url(#garland-picado-tile)" />
    </svg>

    <div
      v-else-if="props.season === 'halloween'"
      class="garland__halloween"
    >
      <svg
        class="garland__web garland__web--left"
        viewBox="0 0 72 72"
        width="68"
        height="68"
        fill="none"
        stroke="currentColor"
        stroke-width="1"
      >
        <path d="M0 0L72 0M0 0L0 72M0 0L54 54M0 0L28 68M0 0L68 28" />
        <path d="M18 0Q19 16 0 18M36 0Q38 33 0 36M55 0Q57 52 0 55" />
      </svg>
      <div class="garland__spider-drop">
        <span class="garland__spider-thread" />
        <svg
          class="garland__spider"
          viewBox="0 0 20 20"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.3"
          stroke-linecap="round"
        >
          <circle cx="10" cy="8.5" r="2.2" fill="currentColor" />
          <circle cx="10" cy="13" r="3" fill="currentColor" />
          <path d="M7.5 11L3 8M7.5 12.5L2.5 12.5M7.8 14L3.5 17" />
          <path d="M12.5 11L17 8M12.5 12.5L17.5 12.5M12.2 14L16.5 17" />
        </svg>
      </div>
      <svg
        class="garland__web garland__web--right"
        viewBox="0 0 72 72"
        width="68"
        height="68"
        fill="none"
        stroke="currentColor"
        stroke-width="1"
      >
        <path d="M72 0L0 0M72 0L72 72M72 0L18 54M72 0L44 68M72 0L4 28" />
        <path d="M54 0Q53 16 72 18M36 0Q34 33 72 36M17 0Q15 52 72 55" />
      </svg>
    </div>

    <svg
      v-else-if="props.season === 'new-year'"
      class="garland__strip"
      width="100%"
      height="24"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id="garland-newyear-tile"
          width="140"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 1 Q35 12 70 2 Q105 12 140 1"
            fill="none"
            stroke="rgba(253, 224, 115, 0.35)"
            stroke-width="1"
          />
          <path
            class="garland__bulb garland__bulb--a"
            d="M35 8l1.3 4 4 1.3-4 1.3-1.3 4-1.3-4-4-1.3 4-1.3z"
            fill="#fde073"
          />
          <circle cx="70" cy="6" r="1.4" fill="#f1f5f9" opacity="0.7" />
          <path
            class="garland__bulb garland__bulb--b"
            d="M105 9l1 3.2 3.2 1-3.2 1-1 3.2-1-3.2-3.2-1 3.2-1z"
            fill="#f1f5f9"
          />
        </pattern>
      </defs>
      <rect width="100%" height="24" fill="url(#garland-newyear-tile)" />
    </svg>

    <svg
      v-else-if="props.season === 'birthday'"
      class="garland__strip"
      width="100%"
      height="22"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id="garland-birthday-tile"
          width="120"
          height="22"
          patternUnits="userSpaceOnUse"
        >
          <line
            x1="0"
            y1="1"
            x2="120"
            y2="1"
            stroke="rgba(255, 209, 92, 0.45)"
            stroke-width="1"
          />
          <polygon points="4,1 26,1 15,18" fill="#ffd15c" opacity="0.78" />
          <polygon points="34,1 56,1 45,18" fill="#60a5fa" opacity="0.72" />
          <polygon points="64,1 86,1 75,18" fill="#f472b6" opacity="0.72" />
          <polygon points="94,1 116,1 105,18" fill="#5ce69a" opacity="0.72" />
        </pattern>
      </defs>
      <rect width="100%" height="22" fill="url(#garland-birthday-tile)" />
    </svg>

    <svg
      v-else-if="props.season === 'valentines'"
      class="garland__strip"
      width="100%"
      height="22"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id="garland-valentines-tile"
          width="140"
          height="22"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 1 Q35 10 70 2 Q105 10 140 1"
            fill="none"
            stroke="rgba(251, 123, 142, 0.35)"
            stroke-width="1"
          />
          <path
            d="M35 17.5s-4.5-3-4.5-6a2.5 2.5 0 0 1 4.5-1.5 2.5 2.5 0 0 1 4.5 1.5c0 3-4.5 6-4.5 6z"
            fill="none"
            stroke="#fb7b8e"
            stroke-width="1.3"
            opacity="0.82"
          />
          <path
            d="M105 16.5s-3.8-2.5-3.8-5a2.1 2.1 0 0 1 3.8-1.2 2.1 2.1 0 0 1 3.8 1.2c0 2.5-3.8 5-3.8 5z"
            fill="#fda4af"
            opacity="0.55"
          />
        </pattern>
      </defs>
      <rect width="100%" height="22" fill="url(#garland-valentines-tile)" />
    </svg>

    <div
      v-else-if="props.season === 'programmer-day'"
      class="garland__binary-line"
    />
  </div>
</template>

<script lang="ts" setup>
// Imports
import type { Props } from "./SeasonalGarland.d.ts";

// Component Options

// Props and Emits
const props = defineProps<Props>();

// Composition API Helpers

// Reactive Variables

// Computed Properties

// Watchers

// Lifecycle Hooks

// Methods
</script>

<style lang="sass" scoped>
.garland
  position: absolute
  top: 100%
  left: 0
  right: 0
  pointer-events: none
  user-select: none
  overflow: visible

.garland__strip
  display: block
  width: 100%

.garland__halloween
  position: relative
  width: 100%
  height: 0

.garland__web
  position: absolute
  top: 0
  color: accent-alpha(0.45)
  &--left
    left: 0
  &--right
    right: 0

.garland__spider-drop
  position: absolute
  top: 0
  left: 24px
  display: flex
  flex-direction: column
  align-items: center
  color: accent-alpha(0.75)
  transform-origin: top center
  @media (prefers-reduced-motion: no-preference)
    animation: spider-sway 5.5s ease-in-out infinite

.garland__spider-thread
  display: block
  width: 1px
  height: 36px
  background: accent-alpha(0.38)

.garland__spider
  margin-top: -2px

.garland__binary-line
  height: 2px
  width: 100%
  background: repeating-linear-gradient(to right, accent-alpha(0.55) 0 8px, transparent 8px 14px, accent-alpha(0.28) 14px 18px, transparent 18px 26px)

@media (prefers-reduced-motion: no-preference)
  .garland__bulb--a
    animation: bulb-glow 4.2s ease-in-out infinite
  .garland__bulb--b
    animation: bulb-glow 4.2s ease-in-out 2.1s infinite

@keyframes bulb-glow
  0%, 100%
    opacity: 1
  50%
    opacity: 0.48

@keyframes spider-sway
  0%, 100%
    transform: rotate(-3deg)
  50%
    transform: rotate(3deg)

@media (forced-colors: active)
  .garland
    display: none
</style>
