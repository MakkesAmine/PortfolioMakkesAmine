import { clamp, goldWave, mix, put, seed, smooth, wave } from '../math';
import type { Kind, Light, Scene, View } from '../types';

/** The banner itself: tangled threads that a query puts in order, up to the name. */
const flow = (first: boolean, light: Light, band: (v: View) => number): Kind => {
  /** The same on a phone, from top to bottom: the query stops the threads one by one. */
  const fall = (v: View, s: Scene, n: number, u: number) => {
    const q = seed(n), from = first ? -10 : s.sec.y - v.H * 0.5, len = s.query.y - from, late = first ? 1 - v.intro : 0;
    const y = from + u * (len - 14 - q.e * v.H * 0.1 + late * v.H), o = smooth(from + len * 0.16 + late * v.H, from + len * 0.74 + late * v.H * 1.2, y);
    put(mix(v.W * (0.5 + wave(n, y, v.time, 2.4) * 1.1), s.tag.x + 12 + (n / (v.N - 1)) * band(v), o), y, clamp(((y - from) / (len + late * v.H * 1.3)) * 1.05 + (q.c - 0.5) * 0.12));
  };
  return {
    live: true,
    ends: first,
    light,
    marks() {},
    shape(v, s, n, u) {
      if (v.phone) return fall(v, s, n, u);
      const k = 1584 / Math.max(v.W, 700), q = seed(n), L = s.tag.x, late = 1 - v.intro, far = first ? late : 0;
      const endX = mix(L - (first ? 0.13 : 0.2) * v.W, L - (first ? 0.022 : 0.043) * v.W, q.e) + far * v.W * (0.75 + q.c * 0.4);
      const x = -10 + u * (endX + 10);
      const o = smooth(0.07 * v.W + far * v.W * 1.1, L - (first ? 0.11 : 0.24) * v.W + far * v.W * 1.25, x);
      const h = first ? Math.max(v.H, s.sec.h) : s.sec.h;
      const y = mix(s.sec.y + h * 0.5 + wave(n, x, v.time, k) * h, s.tag.cy + (n / (v.N - 1) - 0.5) * band(v), o);
      const z = first ? (x / v.W) * mix(1, (0.62 * v.W) / L, v.intro) : x / v.W;
      put(x, y, clamp(z * 1.05 - 0.05 + 0.26 * o * smooth(0.2, 0.6, z) + (q.c - 0.5) * 0.14 - far * 0.5));
    },
    gold(v, s, u) {
      if (v.phone) {
        const from = first ? -12 : s.sec.y - v.H * 0.5, y = from + u * (s.tag.y + 2 - from), len = s.query.y - from;
        return put(mix(v.W * 0.52 + goldWave(y, v.time, 2.4) * v.W * 1.7, s.tag.x + 14, smooth(from + len * 0.1, from + len * 0.8, y)), y);
      }
      const L = s.tag.x + 2, x = -12 + u * (L + 12), k = 1584 / Math.max(v.W, 700), o = smooth(0.09 * v.W, L - (first ? 0.12 : 0.27) * v.W, x);
      put(x, mix(s.sec.y + s.sec.h * 0.34 + goldWave(x, v.time, k) * s.sec.h, s.tag.cy, o));
    },
  };
};

export const hero = flow(true, [0.02, 0.55, 1, 0.9, 0.35, 0.8], (v) => (v.phone ? 120 : clamp(v.W * 0.081, 70, 128)));
export const contact = flow(false, [0, 0.6, 1, 0.9, 0.45, 0.7], () => 3);
