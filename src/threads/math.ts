export const TAU = Math.PI * 2;
export const clamp = (v: number, a = 0, b = 1): number => (v < a ? a : v > b ? b : v);
export const smooth = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
export const ease = (x: number): number => 1 - (1 - clamp(x)) ** 2.6;

/** A number between 0 and 1 that is always the same for the same index: the drawing never changes from one visit to the next. */
export const rnd = (i: number): number => {
  let h = Math.imul(i + 5, 2654435761);
  h ^= h >>> 15;
  h = Math.imul(h, 2246822519);
  h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
};

export interface Seed { a: number; b: number; c: number; d: number; e: number; f1: number; f2: number }
export const MOST = 90;
export const seeds: Seed[] = Array.from({ length: MOST }, (_, n) => ({
  a: rnd(n) * 6.3,
  b: rnd(n + 300) * 6.3,
  c: rnd(n + 600),
  d: rnd(n + 900),
  e: rnd(n + 1200) ** 0.8,
  f1: 0.004 + rnd(n + 50) * 0.006,
  f2: 0.009 + rnd(n + 70) * 0.012,
}));
export const seed = (n: number): Seed => seeds[n % MOST]!;

/** Disorder: three slow waves per thread, drifting with time. */
export const wave = (n: number, x: number, t: number, k: number): number => {
  const q = seed(n);
  return (q.d - 0.5) * 1.12 + 0.24 * Math.sin(x * k * q.f1 + q.a + t * 0.16) + 0.106 * Math.sin(x * k * q.f2 + q.b - t * 0.11) + 0.065 * Math.sin(x * k * 0.021 + q.a * 2 + t * 0.2);
};
export const goldWave = (x: number, t: number, k: number): number => 0.157 * Math.sin(x * k * 0.0098 + 2.1 + t * 0.14) + 0.05 * Math.sin(x * k * 0.023 + 0.6 - t * 0.1);

/** The last point computed: x, y in the page, and its colour from 0 (disorder, red) to 1 (order, blue). Below 0, gold. */
export const out: [number, number, number] = [0, 0, 0];
export const put = (x: number, y: number, c = 0): void => {
  out[0] = x;
  out[1] = y;
  out[2] = c;
};
