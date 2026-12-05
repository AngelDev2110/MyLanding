<template>
  <canvas
    ref="canvasRef"
    class="seasonal-overlay"
    :class="{ 'seasonal-overlay--ready': ready }"
    aria-hidden="true"
  />
</template>

<script lang="ts" setup>
// Imports
import type { Props } from "./SeasonalOverlay.d.ts";
import {
  DESKTOP_MIN_WIDTH,
  EFFECT_SPECS,
  MARGIN_BAND,
  MAX_DELTA_SECONDS,
} from "./constants";

type ParticleKind =
  | "dot"
  | "crystal"
  | "petal"
  | "blossom"
  | "bat"
  | "moon"
  | "star"
  | "glyph"
  | "heart-stroke"
  | "heart-fill"
  | "confetti";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  phase: number;
  spin: number;
  rotation: number;
  sway: number;
  kind: ParticleKind;
  glyph?: string;
}

interface Burst {
  x: number;
  y: number;
  age: number;
  duration: number;
  maxRadius: number;
  color: string;
  secondaryColor: string;
  rays: number;
}

// Component Options

// Props and Emits
const props = defineProps<Props>();

// Composition API Helpers

// Reactive Variables
const canvasRef = ref<HTMLCanvasElement | null>(null);
const ready = ref(false);

let ctx: CanvasRenderingContext2D | null = null;
let width = 0;
let height = 0;
let particles: Particle[] = [];
let bursts: Burst[] = [];
let burstCooldown = 0.6;
let frameId = 0;
let lastTime = 0;
let paused = false;

// Computed Properties

// Watchers
watch(
  () => props.effect,
  () => {
    if (!ctx) return;
    resetScene();
  },
);

// Lifecycle Hooks
onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas) return;
  ctx = canvas.getContext("2d");
  if (!ctx) return;

  resizeCanvas();
  resetScene();
  window.addEventListener("resize", resizeCanvas);
  document.addEventListener("visibilitychange", onVisibilityChange);
  requestAnimationFrame(() => {
    ready.value = true;
  });
  startLoop();
});

onUnmounted(() => {
  stopLoop();
  window.removeEventListener("resize", resizeCanvas);
  document.removeEventListener("visibilitychange", onVisibilityChange);
  ctx = null;
});

// Methods
function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]!;
}

// Bias particles into outer margins on desktop so the reading column stays legible
function pickSpawnX(marginBias: number): { x: number; inCenter: boolean } {
  const desktop = width >= DESKTOP_MIN_WIDTH;
  if (desktop && Math.random() < marginBias) {
    const leftSide = Math.random() < 0.5;
    const x = leftSide
      ? rand(10, width * MARGIN_BAND)
      : rand(width * (1 - MARGIN_BAND), width - 10);
    return { x, inCenter: false };
  }
  const x = rand(10, Math.max(20, width - 10));
  const inCenter =
    desktop && x > width * MARGIN_BAND && x < width * (1 - MARGIN_BAND);
  return { x, inCenter };
}

function pickKind(): ParticleKind {
  const r = Math.random();
  switch (props.effect) {
    case "snow":
      return r < 0.42 ? "crystal" : "dot";
    case "petals":
      return r < 0.22 ? "blossom" : "petal";
    case "embers":
      if (r < 0.22) return "bat";
      if (r < 0.36) return "moon";
      return "dot";
    case "sparks":
      return r < 0.55 ? "star" : "dot";
    case "binary":
      return "glyph";
    case "hearts":
      if (r < 0.18) return "glyph";
      return r < 0.6 ? "heart-stroke" : "heart-fill";
    case "confetti":
      return r < 0.2 ? "star" : "confetti";
  }
}

function spawnParticle(initial: boolean): Particle {
  const spec = EFFECT_SPECS[props.effect];
  const kind = pickKind();
  const { x, inCenter } = pickSpawnX(spec.marginBias);

  // Depth factor couples size, speed, and alpha for natural parallax
  const depth = Math.random();
  const baseSpeed = spec.speedMin + depth * (spec.speedMax - spec.speedMin);
  let size = spec.sizeMin + depth * (spec.sizeMax - spec.sizeMin);
  let vy = spec.direction === "down" ? baseSpeed : -baseSpeed;
  let vx = rand(-12, 12);

  if (kind === "dot" && props.effect === "snow") {
    size = rand(1.6, 3.6);
  } else if (kind === "crystal") {
    size = rand(5.5, 11.5);
  } else if (kind === "bat") {
    size = rand(10, 15);
    vx = (Math.random() < 0.5 ? 1 : -1) * rand(22, 42);
    vy = rand(-12, 6);
  } else if (kind === "moon") {
    size = rand(7, 10.5);
    vy = -rand(10, 22);
  } else if (kind === "dot" && props.effect === "embers") {
    size = rand(1.8, 3.8);
  }

  let y: number;
  if (initial) {
    y = kind === "bat" ? rand(height * 0.08, height * 0.55) : rand(0, height);
  } else if (kind === "bat") {
    y = rand(height * 0.1, height * 0.55);
  } else {
    y =
      spec.direction === "down"
        ? rand(-36, -6)
        : rand(height + 6, height + 36);
  }

  const spawnX =
    !initial && kind === "bat" ? (vx > 0 ? -24 : width + 24) : x;

  const baseAlpha = spec.alphaMin + depth * (spec.alphaMax - spec.alphaMin);
  const alpha = inCenter ? baseAlpha * 0.42 : baseAlpha;

  return {
    x: spawnX,
    y,
    vx,
    vy,
    size,
    alpha,
    color: pick(spec.colors),
    phase: rand(0, Math.PI * 2),
    spin: rand(-1.3, 1.3),
    rotation: rand(0, Math.PI * 2),
    sway: kind === "bat" ? 0 : rand(10, 26),
    kind,
    glyph: kind === "glyph" && spec.glyphs ? pick(spec.glyphs) : undefined,
  };
}

function resizeCanvas() {
  const canvas = canvasRef.value;
  if (!canvas || !ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function spawnBurst(forceSide?: "left" | "right"): Burst {
  const desktop = width >= DESKTOP_MIN_WIDTH;
  const leftSide = forceSide ? forceSide === "left" : Math.random() < 0.5;
  const x = desktop
    ? leftSide
      ? rand(width * 0.05, width * 0.2)
      : rand(width * 0.8, width * 0.95)
    : rand(width * 0.14, width * 0.86);
  return {
    x,
    y: rand(height * 0.16, height * 0.44),
    age: 0,
    duration: rand(2.2, 3.1),
    maxRadius: rand(38, 62),
    color: pick(EFFECT_SPECS.sparks.colors),
    secondaryColor: pick(EFFECT_SPECS.sparks.colors),
    rays: 14,
  };
}

function resetScene() {
  const spec = EFFECT_SPECS[props.effect];
  const count =
    width >= DESKTOP_MIN_WIDTH ? spec.countDesktop : spec.countMobile;
  particles = Array.from({ length: count }, () => spawnParticle(true));
  bursts = [];

  if (props.effect === "sparks") {
    bursts.push(spawnBurst("left"), spawnBurst("right"));
    burstCooldown = 2.2;
  } else if (props.effect === "confetti") {
    // Celebratory corner toss on arrival without overwhelming the center
    const extra = Array.from({ length: 14 }, (_, i) => {
      const left = i % 2 === 0;
      const p = spawnParticle(false);
      p.x = left ? rand(12, width * 0.16) : rand(width * 0.84, width - 12);
      p.y = rand(68, 130);
      p.vx = (left ? 1 : -1) * rand(18, 56);
      p.vy = rand(18, 48);
      p.alpha = Math.min(0.75, p.alpha * 1.15);
      return p;
    });
    particles.push(...extra);
  }
}

function drawCrystal(c: CanvasRenderingContext2D, p: Particle) {
  const r = p.size;
  c.save();
  c.translate(p.x, p.y);
  c.rotate(p.rotation);
  c.strokeStyle = p.color;
  c.lineWidth = Math.max(0.9, r * 0.12);
  c.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(0, -r);
    c.moveTo(0, -r * 0.58);
    c.lineTo(r * 0.26, -r * 0.8);
    c.moveTo(0, -r * 0.58);
    c.lineTo(-r * 0.26, -r * 0.8);
    c.stroke();
    c.rotate(Math.PI / 3);
  }
  c.restore();
}

function drawPetal(c: CanvasRenderingContext2D, p: Particle) {
  c.save();
  c.translate(p.x, p.y);
  c.rotate(p.rotation);
  c.scale(1, 0.4 + 0.6 * Math.abs(Math.cos(p.phase)));
  c.fillStyle = p.color;
  c.beginPath();
  c.moveTo(0, -p.size);
  c.quadraticCurveTo(p.size * 0.85, -p.size * 0.2, 0, p.size);
  c.quadraticCurveTo(-p.size * 0.85, -p.size * 0.2, 0, -p.size);
  c.fill();
  c.restore();
}

function drawBlossom(c: CanvasRenderingContext2D, p: Particle) {
  const r = p.size * 0.65;
  c.save();
  c.translate(p.x, p.y);
  c.rotate(p.rotation);
  c.fillStyle = p.color;
  for (let i = 0; i < 6; i++) {
    c.beginPath();
    c.ellipse(0, -r * 0.55, r * 0.34, r * 0.55, 0, 0, Math.PI * 2);
    c.fill();
    c.rotate(Math.PI / 3);
  }
  c.restore();
}

function drawBat(c: CanvasRenderingContext2D, p: Particle) {
  const s = p.size;
  const flap = Math.sin(p.phase * 4.5) * 0.35;
  c.save();
  c.translate(p.x, p.y);
  c.strokeStyle = p.color;
  c.fillStyle = p.color;
  c.lineWidth = 1.4;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(0, 0);
  c.quadraticCurveTo(-s * 0.55, -s * (0.6 + flap), -s, s * (0.1 - flap));
  c.quadraticCurveTo(-s * 0.45, s * 0.05, 0, s * 0.22);
  c.quadraticCurveTo(s * 0.45, s * 0.05, s, s * (0.1 - flap));
  c.quadraticCurveTo(s * 0.55, -s * (0.6 + flap), 0, 0);
  c.fill();
  c.restore();
}

function drawMoon(c: CanvasRenderingContext2D, p: Particle) {
  const r = p.size;
  c.save();
  c.translate(p.x, p.y);
  c.rotate(-0.4 + Math.sin(p.phase * 0.6) * 0.15);
  c.strokeStyle = p.color;
  c.lineWidth = 1.3;
  c.beginPath();
  c.arc(0, 0, r, 0.4, Math.PI * 1.75);
  c.quadraticCurveTo(-r * 0.15, -r * 0.15, r * Math.cos(0.4), r * Math.sin(0.4));
  c.stroke();
  c.restore();
}

function drawHeart(c: CanvasRenderingContext2D, p: Particle, filled: boolean) {
  const s = p.size;
  c.save();
  c.translate(p.x, p.y);
  c.rotate(Math.sin(p.phase) * 0.2);
  c.beginPath();
  c.moveTo(0, s * 0.38);
  c.bezierCurveTo(-s, -s * 0.25, -s * 0.55, -s, 0, -s * 0.32);
  c.bezierCurveTo(s * 0.55, -s, s, -s * 0.25, 0, s * 0.38);
  if (filled) {
    c.fillStyle = p.color;
    c.fill();
  } else {
    c.strokeStyle = p.color;
    c.lineWidth = 1.4;
    c.stroke();
  }
  c.restore();
}

function drawConfetti(c: CanvasRenderingContext2D, p: Particle) {
  c.save();
  c.translate(p.x, p.y);
  c.rotate(p.rotation);
  c.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(p.phase * 1.6)));
  c.fillStyle = p.color;
  c.fillRect(-p.size * 0.5, -p.size * 0.22, p.size, p.size * 0.44);
  c.restore();
}

function drawStar(c: CanvasRenderingContext2D, p: Particle) {
  const r = p.size;
  c.save();
  c.translate(p.x, p.y);
  c.rotate(p.rotation * 0.4);
  c.fillStyle = p.color;
  c.beginPath();
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const mid = angle + Math.PI / 4;
    const ox = Math.cos(angle) * r;
    const oy = Math.sin(angle) * r;
    const ix = Math.cos(mid) * (r * 0.26);
    const iy = Math.sin(mid) * (r * 0.26);
    if (i === 0) c.moveTo(ox, oy);
    else c.lineTo(ox, oy);
    c.lineTo(ix, iy);
  }
  c.closePath();
  c.fill();
  c.restore();
}

function drawParticle(c: CanvasRenderingContext2D, p: Particle) {
  c.globalAlpha = p.alpha;

  switch (p.kind) {
    case "crystal":
      drawCrystal(c, p);
      break;
    case "petal":
      drawPetal(c, p);
      break;
    case "blossom":
      drawBlossom(c, p);
      break;
    case "bat":
      drawBat(c, p);
      break;
    case "moon":
      drawMoon(c, p);
      break;
    case "heart-stroke":
      drawHeart(c, p, false);
      break;
    case "heart-fill":
      drawHeart(c, p, true);
      break;
    case "confetti":
      drawConfetti(c, p);
      break;
    case "star":
      drawStar(c, p);
      break;
    case "glyph":
      if (p.glyph) {
        c.fillStyle = p.color;
        c.font = `500 ${p.size}px "JetBrains Mono", monospace`;
        c.fillText(p.glyph, p.x, p.y);
      }
      break;
    default:
      c.fillStyle = p.color;
      c.beginPath();
      c.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      c.fill();
  }
}

function drawBursts(c: CanvasRenderingContext2D, dt: number) {
  if (props.effect !== "sparks") return;

  burstCooldown -= dt;
  if (burstCooldown <= 0 && bursts.length < 3) {
    bursts.push(spawnBurst());
    burstCooldown = rand(2.5, 4.2);
  }

  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i]!;
    b.age += dt;
    if (b.age >= b.duration) {
      bursts.splice(i, 1);
      continue;
    }
    const progress = b.age / b.duration;
    const eased = 1 - Math.pow(1 - progress, 3);
    const fade = Math.sin(progress * Math.PI);
    const droop = progress * progress * 18;
    const inner = b.maxRadius * eased * 0.42;
    const outer = b.maxRadius * eased;

    c.save();
    c.lineCap = "round";
    for (let r = 0; r < b.rays; r++) {
      const angle = (r / b.rays) * Math.PI * 2;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      c.globalAlpha = 0.5 * fade;
      c.strokeStyle = r % 2 === 0 ? b.color : b.secondaryColor;
      c.lineWidth = r % 2 === 0 ? 1.4 : 1;
      c.beginPath();
      c.moveTo(b.x + cos * inner, b.y + sin * inner + droop * 0.4);
      c.lineTo(b.x + cos * outer, b.y + sin * outer + droop);
      c.stroke();

      c.globalAlpha = 0.65 * fade;
      c.fillStyle = b.color;
      c.beginPath();
      c.arc(b.x + cos * outer, b.y + sin * outer + droop, 1.3, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }
}

function step(now: number) {
  if (paused || !ctx) return;

  const dt = Math.min(
    MAX_DELTA_SECONDS,
    lastTime ? (now - lastTime) / 1000 : 0.016,
  );
  lastTime = now;

  ctx.clearRect(0, 0, width, height);

  const spec = EFFECT_SPECS[props.effect];
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i]!;
    p.phase += dt * 1.15;
    p.rotation += p.spin * dt;
    p.x += (p.vx + Math.sin(p.phase) * p.sway) * dt;
    p.y += p.vy * dt;

    const outOfBounds =
      p.kind === "bat"
        ? p.x < -50 || p.x > width + 50 || p.y < -40 || p.y > height + 40
        : spec.direction === "down"
          ? p.y > height + 28
          : p.y < -28;
    if (outOfBounds || p.x < -56 || p.x > width + 56) {
      particles[i] = spawnParticle(false);
    } else {
      drawParticle(ctx, p);
    }
  }

  drawBursts(ctx, dt);
  ctx.globalAlpha = 1;
  frameId = requestAnimationFrame(step);
}

function startLoop() {
  if (frameId || paused) return;
  lastTime = 0;
  frameId = requestAnimationFrame(step);
}

function stopLoop() {
  if (!frameId) return;
  cancelAnimationFrame(frameId);
  frameId = 0;
}

function onVisibilityChange() {
  paused = document.hidden;
  if (paused) {
    stopLoop();
  } else {
    startLoop();
  }
}
</script>

<style lang="sass" scoped>
// Sits above the CRT film grain (50) so holiday particles read cleanly, below greeting card (90) and navbar (100)
.seasonal-overlay
  position: fixed
  inset: 0
  width: 100%
  height: 100%
  z-index: 55
  pointer-events: none
  opacity: 0
  transition: opacity $transition-slow
  &--ready
    opacity: 1

@media (prefers-reduced-motion: reduce), (forced-colors: active)
  .seasonal-overlay
    display: none
</style>
