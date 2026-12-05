export type SeasonId =
  | "valentines"
  | "programmer-day"
  | "birthday"
  | "halloween"
  | "dia-de-muertos"
  | "christmas"
  | "new-year";

export type AmbientEffect =
  | "snow"
  | "petals"
  | "sparks"
  | "embers"
  | "binary"
  | "hearts"
  | "confetti";

export interface SeasonConfig {
  id: SeasonId;
  ambient: AmbientEffect;
  hasTerminalCmd?: boolean;
  hasFooterBuilt?: boolean;
  matches: (date: Date) => boolean;
}

const MS_PER_DAY = 86_400_000;

// UTC midnight math avoids off-by-one shifts across DST transitions
function getDayOfYear(date: Date): number {
  const current = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const startOfYear = Date.UTC(date.getFullYear(), 0, 0);
  return Math.round((current - startOfYear) / MS_PER_DAY);
}

export const SEASONS: SeasonConfig[] = [
  {
    id: "valentines",
    ambient: "hearts",
    hasTerminalCmd: true,
    hasFooterBuilt: true,
    matches: (d) => d.getMonth() === 1 && d.getDate() === 14,
  },
  {
    id: "programmer-day",
    ambient: "binary",
    hasTerminalCmd: true,
    hasFooterBuilt: true,
    matches: (d) => getDayOfYear(d) === 256,
  },
  {
    id: "birthday",
    ambient: "confetti",
    hasTerminalCmd: true,
    hasFooterBuilt: true,
    matches: (d) => d.getMonth() === 9 && d.getDate() === 21,
  },
  {
    id: "halloween",
    ambient: "embers",
    hasTerminalCmd: true,
    hasFooterBuilt: true,
    matches: (d) =>
      d.getMonth() === 9 && d.getDate() >= 25 && d.getDate() <= 31,
  },
  {
    id: "dia-de-muertos",
    ambient: "petals",
    hasTerminalCmd: true,
    hasFooterBuilt: true,
    matches: (d) =>
      d.getMonth() === 10 && (d.getDate() === 1 || d.getDate() === 2),
  },
  {
    id: "christmas",
    ambient: "snow",
    hasTerminalCmd: true,
    hasFooterBuilt: true,
    matches: (d) =>
      d.getMonth() === 11 && d.getDate() >= 1 && d.getDate() <= 26,
  },
  {
    id: "new-year",
    ambient: "sparks",
    hasTerminalCmd: true,
    hasFooterBuilt: true,
    matches: (d) =>
      (d.getMonth() === 11 && d.getDate() === 31) ||
      (d.getMonth() === 0 && d.getDate() >= 1 && d.getDate() <= 3),
  },
];

export function resolveSeason(
  date: Date = new Date(),
  override?: string | null,
): SeasonConfig | null {
  if (override) {
    const normalized = override.trim().toLowerCase();
    if (normalized === "none" || normalized === "off") return null;
    return SEASONS.find((s) => s.id === normalized) ?? null;
  }
  return SEASONS.find((s) => s.matches(date)) ?? null;
}

export function getNewYearTarget(date: Date = new Date()): number {
  return date.getMonth() === 11 ? date.getFullYear() + 1 : date.getFullYear();
}
