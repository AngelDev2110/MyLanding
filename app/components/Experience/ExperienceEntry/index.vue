<template>
  <li class="exp-entry">
    <span class="exp-entry__graph" aria-hidden="true">*</span>

    <div class="exp-entry__body">
      <p class="exp-entry__meta">
        <span class="exp-entry__period">
          <template v-for="(part, index) in periodParts" :key="index">
            <template v-if="index > 0">{{ rangeSeparator }}</template>
            <time v-if="part.datetime" :datetime="part.datetime">{{
              part.text
            }}</time>
            <template v-else>{{ part.text }}</template>
          </template>
        </span>
        <template v-if="props.entry.organization">
          <span class="exp-entry__sep" aria-hidden="true">·</span>
          <span class="exp-entry__org">{{ props.entry.organization }}</span>
        </template>
        <span class="exp-entry__sep" aria-hidden="true">·</span>
        <span>{{ props.entry.type }}</span>
      </p>
      <h3 class="exp-entry__role">{{ props.entry.role }}</h3>

      <p v-if="props.entry.summary" class="exp-entry__summary">
        {{ props.entry.summary }}
      </p>

      <ul class="exp-entry__highlights">
        <li
          v-for="(h, i) in props.entry.highlights"
          :key="i"
          class="exp-entry__highlight"
        >
          {{ h }}
        </li>
      </ul>

      <ul class="exp-entry__tags">
        <li v-for="tag in props.entry.tags" :key="tag" class="exp-entry__tag">
          <span aria-hidden="true">#</span>{{ tag }}
        </li>
      </ul>
    </div>
  </li>
</template>

<script lang="ts" setup>
// Imports
import type { Props } from "./ExperienceEntry.d.ts";

// Component Options

// Props and Emits
const props = defineProps<Props>();

// Composition API Helpers

// Reactive Variables
const YEAR = /^\d{4}$/;
const MONTH_YEAR = /^([A-Za-z]{3})\s+(\d{4})$/;
const MONTHS: Record<string, string> = {
  Jan: "01",
  Ene: "01",
  Feb: "02",
  Mar: "03",
  Apr: "04",
  Abr: "04",
  May: "05",
  Jun: "06",
  Jul: "07",
  Aug: "08",
  Ago: "08",
  Sep: "09",
  Oct: "10",
  Nov: "11",
  Dec: "12",
  Dic: "12",
};

// Computed Properties
// "Feb 2024 – Present" → ISO datetime on years and month+year pairs; non-date words stay plain text
const periodParts = computed(() =>
  props.entry.period
    .split("–")
    .map((part) => part.trim())
    .map((text) => ({ text, datetime: toDatetime(text) })),
);

const rangeSeparator = computed(() =>
  periodParts.value.length === 2 &&
  periodParts.value.every((part) => YEAR.test(part.text))
    ? "–"
    : " – ",
);

// Watchers

// Lifecycle Hooks

// Methods
function toDatetime(part: string): string | null {
  if (YEAR.test(part)) return part;
  const match = MONTH_YEAR.exec(part);
  if (!match) return null;
  const month = MONTHS[match[1]];
  return month ? `${match[2]}-${month}` : null;
}
</script>

<style lang="sass" scoped>
// git log --graph: a "*" per commit and a "|" rail joining it to the next one
.exp-entry
  position: relative
  display: grid
  grid-template-columns: 2ch 1fr
  column-gap: 10px
  @media (min-width: $bp-sm)
    column-gap: 14px
  padding-bottom: 32px
  &::before
    content: ''
    position: absolute
    left: calc(1ch - 0.5px)
    top: 1.6em
    bottom: 4px
    width: 1px
    background: rgba($accent, 0.45)
  &:last-child
    padding-bottom: 4px
    &::before
      display: none

  &__graph
    font-family: $font-mono
    font-size: 1.05rem
    line-height: 1.5
    font-weight: 700
    text-align: center
    color: $accent
    text-shadow: 0 0 8px rgba($accent, 0.45)

  &__body
    min-width: 0

  // Narrow screens stack period and type instead of leaving a dangling "·"
  &__meta
    display: flex
    flex-direction: column
    @media (min-width: $bp-sm)
      flex-direction: row
      flex-wrap: wrap
    gap: 2px 10px
    margin: 0
    font-family: $font-mono
    font-size: 0.8rem
    line-height: 1.9
    color: $text-muted

  &__period
    color: $accent

  &__org
    color: $white
    font-weight: 600

  &__sep
    display: none
    color: $gray-600
    @media (min-width: $bp-sm)
      display: inline

  &__role
    margin: 2px 0 12px
    font-family: $font-display
    font-size: clamp(1.3rem, 2.6vw, 1.7rem)
    font-weight: 700
    line-height: 1.2
    letter-spacing: -0.01em
    color: $white

  &__summary
    margin: 0 0 14px
    max-width: 68ch
    font-size: 0.95rem
    line-height: 1.6
    color: $white

  &__highlights
    list-style: none
    padding: 0
    margin: 0 0 14px
    max-width: 68ch
    display: flex
    flex-direction: column
    gap: 8px

  &__highlight
    position: relative
    padding-left: 14px
    font-size: 0.95rem
    color: $text-muted
    line-height: 1.6
    &::before
      content: '-'
      position: absolute
      left: 0
      font-family: $font-mono
      color: $accent

  &__tags
    list-style: none
    display: flex
    flex-wrap: wrap
    gap: 4px 14px
    margin: 0
    padding: 0

  &__tag
    font-family: $font-mono
    font-size: 0.78rem
    color: $text-muted
    white-space: nowrap
    span
      color: $accent
</style>
