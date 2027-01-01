/**
 * Motion and color of the hero's project wall, without the DOM (Hero.astro draws it).
 *
 * One number, the wall position, drives everything: panel n is active at position n, and the ring repeats.
 * The values were felt and approved in the prototype (openspec/changes/oxapampa-direction/proposal.md,
 * "Motion values").
 */
export const WALL = {
  /** Time per project, in ms. */
  dwell: 5200,
  /** Panels the wall drifts while a project rests. */
  drift: 0.05,
  /** Spring stiffness of a turn; the damping is always critical. */
  stiffness: 34,
  /** Panels the wall travels when it enters. */
  intro: 1.5,
  /** Angle between panels, in radians. */
  step: (49 * Math.PI) / 180,
  /** Angle of the active panel from the center, on the curved wall. */
  offset: (33 * Math.PI) / 180,
  /** The camera sits this far behind the center of the cylinder (radius 1). */
  camera: 0.3,
  /** Panel size: arc and height, in radii. */
  panelArc: 0.8,
  panelHeight: 0.5,
} as const;

/** L, chroma and hue. */
export type Oklch = readonly [number, number, number];

export interface WallGeometry {
  /** Pixels per radius. */
  focal: number;
  centerX: number;
  /** Angle of the active panel. */
  offset: number;
  /** Phones show the wall unrolled: one flat panel. */
  flat: boolean;
}

export function wrap(n: number, count: number): number {
  return ((n % count) + count) % count;
}

/** Panels to turn from panel `from` (on any lap) to project `to` (0 to count - 1), the short way around. */
export function shortestTurn(from: number, to: number, count: number): number {
  const turn = wrap(to - from, count);
  return turn > count / 2 ? turn - count : turn;
}

/** 0 to 1: how far the colors are from the panel on the left to the next one. They only move mid-turn. */
export function colorBlend(position: number): number {
  const t = Math.min(1, Math.max(0, (position - Math.floor(position) - 0.2) / 0.6));
  return t * t * (3 - 2 * t);
}

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

/** '#rrggbb' to its channels, 0 to 255. */
export function hexChannels(hex: string): [number, number, number] {
  const value = parseInt(hex.trim().slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

export function toOklch(hex: string): Oklch {
  const [r, g, b] = hexChannels(hex).map((c) => toLinear(c / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(A, B), Math.atan2(B, A)];
}

/** Mixes along the shorter hue arc, so yellow reaches blue through green and never through grey. */
export function mixAccent(from: Oklch, to: Oklch, t: number): [number, number, number] {
  const arc = wrap(to[2] - from[2] + Math.PI, 2 * Math.PI) - Math.PI;
  const L = from[0] + (to[0] - from[0]) * t;
  const chroma = from[1] + (to[1] - from[1]) * t;
  const hue = from[2] + arc * t;
  const a = chroma * Math.cos(hue);
  const b = chroma * Math.sin(hue);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const channel = (c: number) => Math.round(255 * Math.min(1, Math.max(0, toGamma(Math.max(0, c)))));
  return [
    channel(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    channel(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    channel(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

export interface Motion {
  position: number;
  velocity: number;
}

/** One frame of the critically damped spring. It keeps its speed when a drag or a click interrupts it. */
export function springStep({ position, velocity }: Motion, target: number, seconds: number): Motion {
  const substeps = 4;
  const h = seconds / substeps;
  for (let i = 0; i < substeps; i++) {
    velocity += (WALL.stiffness * (target - position) - 2 * Math.sqrt(WALL.stiffness) * velocity) * h;
    position += velocity * h;
  }
  return { position, velocity };
}

/** Panel a released drag settles on: where its throw points, at most two panels from where it started. */
export function releaseTarget({ position, velocity, from }: Motion & { from: number }): number {
  const target = Math.round(position + velocity * 0.22);
  return Math.max(from - 2, Math.min(from + 2, target)) + 0;
}

/** Panel under a horizontal point of the hero. */
export function panelAt(x: number, { focal, centerX, offset, flat }: WallGeometry, position: number): number {
  const u = (x - centerX) / focal;
  const angle = flat ? u : Math.atan(u) + Math.asin((u * WALL.camera) / Math.hypot(1, u));
  return Math.round((angle - offset) / WALL.step + position) + 0;
}
