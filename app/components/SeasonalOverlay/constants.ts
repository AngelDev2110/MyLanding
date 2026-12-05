import type { AmbientEffect } from "~/utils/seasons";

export interface EffectSpec {
  countDesktop: number;
  countMobile: number;
  colors: string[];
  glyphs?: string[];
  direction: "down" | "up";
  speedMin: number;
  speedMax: number;
  sizeMin: number;
  sizeMax: number;
  alphaMin: number;
  alphaMax: number;
  marginBias: number;
}

export const DESKTOP_MIN_WIDTH = 1024;
export const MARGIN_BAND = 0.24;
export const MAX_DELTA_SECONDS = 0.05;

export const EFFECT_SPECS: Record<AmbientEffect, EffectSpec> = {
  snow: {
    countDesktop: 48,
    countMobile: 24,
    colors: ["#f1f5f9", "#dbeafe", "#e0f2fe", "#bbf7d0"],
    direction: "down",
    speedMin: 22,
    speedMax: 52,
    sizeMin: 2,
    sizeMax: 11,
    alphaMin: 0.3,
    alphaMax: 0.68,
    marginBias: 0.62,
  },
  petals: {
    countDesktop: 36,
    countMobile: 18,
    colors: ["#ff9f1c", "#ffbf3c", "#ff7b00", "#ffd166", "#f472b6"],
    direction: "down",
    speedMin: 22,
    speedMax: 44,
    sizeMin: 7.5,
    sizeMax: 13.5,
    alphaMin: 0.34,
    alphaMax: 0.66,
    marginBias: 0.72,
  },
  embers: {
    countDesktop: 36,
    countMobile: 18,
    colors: ["#ff8438", "#fb923c", "#c084fc", "#fde047"],
    direction: "up",
    speedMin: 18,
    speedMax: 40,
    sizeMin: 2.5,
    sizeMax: 12,
    alphaMin: 0.3,
    alphaMax: 0.65,
    marginBias: 0.7,
  },
  sparks: {
    countDesktop: 32,
    countMobile: 16,
    colors: ["#fde073", "#fef08a", "#f1f5f9", "#fab048"],
    direction: "down",
    speedMin: 14,
    speedMax: 32,
    sizeMin: 2.2,
    sizeMax: 5.5,
    alphaMin: 0.3,
    alphaMax: 0.64,
    marginBias: 0.68,
  },
  binary: {
    countDesktop: 34,
    countMobile: 16,
    colors: ["#5ce69a", "#86efac", "#67e8f9"],
    glyphs: ["0x100", "256", "01", "10", "λ", "{}", "true"],
    direction: "down",
    speedMin: 20,
    speedMax: 40,
    sizeMin: 12,
    sizeMax: 14,
    alphaMin: 0.2,
    alphaMax: 0.44,
    marginBias: 0.8,
  },
  hearts: {
    countDesktop: 28,
    countMobile: 14,
    colors: ["#fb7b8e", "#fda4af", "#fecdd3", "#fab048"],
    glyphs: ["<3"],
    direction: "up",
    speedMin: 16,
    speedMax: 34,
    sizeMin: 6.5,
    sizeMax: 12.5,
    alphaMin: 0.28,
    alphaMax: 0.58,
    marginBias: 0.74,
  },
  confetti: {
    countDesktop: 42,
    countMobile: 20,
    colors: ["#ffd15c", "#60a5fa", "#f472b6", "#5ce69a", "#f1f5f9"],
    direction: "down",
    speedMin: 26,
    speedMax: 54,
    sizeMin: 6.5,
    sizeMax: 11.5,
    alphaMin: 0.34,
    alphaMax: 0.68,
    marginBias: 0.74,
  },
};
