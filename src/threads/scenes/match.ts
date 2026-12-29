import { mix, put, seed, smooth } from '../math';
import { lead } from '../leader';
import type { Kind, Scene } from '../types';

/** The nine skills an offer asks for, and the line of the CV where each one is found. -1: missing. */
export const FOUND = [1, 0, -1, 2, 3, -1, 5, 4, -1];
const IN_CV = FOUND.filter((f) => f >= 0).length, GOLDEN = 4;
const left = (s: Scene, line: number) => s.fig.y + s.fig.h * 0.14 + ((line + 0.5) * s.fig.h * 0.72) / IN_CV;
const right = (s: Scene, skill: number) => s.fig.y + ((skill + 0.5) * s.fig.h) / FOUND.length;

export const match: Kind = {
  ends: true,
  light: [0.3, 1, 0.4, 0.3, 0.2, 0.8],
  shape(v, s, n, u) {
    const f = s.fig, per = v.N / FOUND.length, k = Math.min(FOUND.length - 1, Math.floor(n / per)), j = (n - k * per - (per - 1) / 2) * 2.9;
    const xl = f.x + f.w * 0.07, xr = f.x + f.w * 0.93, from = FOUND[k]!;
    if (from >= 0) return put(mix(xl, xr, u), mix(left(s, from) + j, right(s, k) + j, smooth(0.12, 0.88, u)), 0.56 + 0.42 * u);
    put(xr - u * (0.3 + seed(n).e * 0.2) * (xr - xl), right(s, k) + j + Math.sin(u * 9 + n) * u * 7, 0.12 * u);
  },
  gold(v, s, u) {
    const f = s.fig, x = f.x + f.w * 0.93, y = right(s, GOLDEN);
    lead(v, s, u, { x, y, tail: 0.55, after: (w) => put(mix(x, f.x + f.w * 0.07, w), mix(y, left(s, FOUND[GOLDEN]!), smooth(0.12, 0.88, w))) });
  },
};
