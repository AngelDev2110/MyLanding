import type { SeasonConfig } from "~/utils/seasons";

const STORAGE_KEY = "seasonal-decorations";
const GREETING_STORAGE_PREFIX = "seasonal-greeting-dismissed:";

function isDataConstrained(): boolean {
  const conn = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  if (!conn) return false;
  return (
    Boolean(conn.saveData) ||
    conn.effectiveType === "2g" ||
    conn.effectiveType === "slow-2g"
  );
}

function readStoredPreference(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

function writeStoredPreference(enabled: boolean) {
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

function readGreetingDismissed(seasonId: string): boolean {
  try {
    return (
      window.sessionStorage.getItem(`${GREETING_STORAGE_PREFIX}${seasonId}`) ===
      "1"
    );
  } catch {
    return false;
  }
}

function writeGreetingDismissed(seasonId: string) {
  try {
    window.sessionStorage.setItem(`${GREETING_STORAGE_PREFIX}${seasonId}`, "1");
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function useSeason() {
  const detectedSeason = useState<SeasonConfig | null>(
    "season:detected",
    () => null,
  );
  const enabled = useState<boolean>("season:enabled", () => true);
  const greetingDismissed = useState<boolean>(
    "season:greeting-dismissed",
    () => false,
  );
  const reducedMotion = useState<boolean>("season:reduced-motion", () => false);
  const dataConstrained = useState<boolean>(
    "season:data-constrained",
    () => false,
  );
  const seasonYear = useState<number>("season:year", () =>
    getNewYearTarget(),
  );

  const activeSeason = computed<SeasonConfig | null>(() =>
    enabled.value ? detectedSeason.value : null,
  );

  const showGreeting = computed<boolean>(
    () => activeSeason.value !== null && !greetingDismissed.value,
  );

  const ambientAllowed = computed<boolean>(
    () =>
      activeSeason.value !== null &&
      !reducedMotion.value &&
      !dataConstrained.value,
  );

  function toggleDecorations() {
    enabled.value = !enabled.value;
    writeStoredPreference(enabled.value);
  }

  function dismissGreeting() {
    greetingDismissed.value = true;
    if (detectedSeason.value) {
      writeGreetingDismissed(detectedSeason.value.id);
    }
  }

  return {
    detectedSeason: readonly(detectedSeason),
    activeSeason,
    enabled: readonly(enabled),
    showGreeting,
    reducedMotion: readonly(reducedMotion),
    ambientAllowed,
    seasonYear: readonly(seasonYear),
    toggleDecorations,
    dismissGreeting,
  };
}

// Called once in app.vue; client-only resolution avoids SSR/UTC vs visitor-timezone hydration mismatches
export function useSeasonProvider() {
  const detectedSeason = useState<SeasonConfig | null>(
    "season:detected",
    () => null,
  );
  const enabled = useState<boolean>("season:enabled", () => true);
  const greetingDismissed = useState<boolean>(
    "season:greeting-dismissed",
    () => false,
  );
  const reducedMotion = useState<boolean>("season:reduced-motion", () => false);
  const dataConstrained = useState<boolean>(
    "season:data-constrained",
    () => false,
  );
  const seasonYear = useState<number>("season:year", () =>
    getNewYearTarget(),
  );

  const activeSeason = computed<SeasonConfig | null>(() =>
    enabled.value ? detectedSeason.value : null,
  );

  let motionQuery: MediaQueryList | null = null;

  function onMotionChange(event: MediaQueryListEvent) {
    reducedMotion.value = event.matches;
  }

  function syncDocumentSeason(season: SeasonConfig | null) {
    if (typeof document === "undefined") return;
    if (season) {
      document.documentElement.dataset.season = season.id;
    } else {
      delete document.documentElement.dataset.season;
    }
  }

  watch(activeSeason, syncDocumentSeason);

  onMounted(() => {
    const now = new Date();
    seasonYear.value = getNewYearTarget(now);

    const queryOverride = new URLSearchParams(window.location.search).get(
      "season",
    );
    detectedSeason.value = resolveSeason(now, queryOverride);

    // Explicit ?season=<id> previews ignore saved opt-out/dismissal so testing always shows the theme
    const isPreview = Boolean(queryOverride && detectedSeason.value);
    enabled.value = isPreview ? true : readStoredPreference();
    greetingDismissed.value =
      !detectedSeason.value || isPreview
        ? false
        : readGreetingDismissed(detectedSeason.value.id);

    motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotion.value = motionQuery.matches;
    motionQuery.addEventListener("change", onMotionChange);

    dataConstrained.value = isDataConstrained();
    syncDocumentSeason(activeSeason.value);
  });

  onUnmounted(() => {
    motionQuery?.removeEventListener("change", onMotionChange);
    syncDocumentSeason(null);
  });

  return useSeason();
}
