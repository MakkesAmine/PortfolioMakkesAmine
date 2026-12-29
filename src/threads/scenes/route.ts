import { mix, put, seed, smooth, wave } from '../math';
import { lead } from '../leader';
import type { Kind } from '../types';

/** Cumulated shares of the test invoices whose right code is in the first 1, 3 and 5 suggestions. */
const RANKS = [0.3742, 0.6193, 0.7469] as const;
const TONES = [1, 0.8, 0.6, 0.04] as const;

/** 39,200 invoices, by the place of the right code: first, second or third, fourth or fifth, not in the list. */
export const route: Kind = {
  live: true,
  ends: true,
  light: [-0.02, 0.5, 0.9, 0.5, 0.35, 0.8],
  shape(v, s, n, u) {
    const f = s.fig, t = (n + 0.5) / v.N, r = t < RANKS[0] ? 0 : t < RANKS[1] ? 1 : t < RANKS[2] ? 2 : 3, q = seed(n);
    const end = r < 3 ? f.x + f.w * 0.9 : f.x + f.w * (0.5 + q.e * 0.3), x = -10 + u * (end + 10), o = smooth(-0.02 * v.W, f.x + f.w * 0.42, x);
    put(x, mix(f.cy + wave(n, x, v.time, 1.25) * f.h * 0.95, f.y + f.h * (0.085 * (r + 1) + 0.58 * t), o), mix(0.03 + q.c * 0.12, TONES[r], smooth(0.12, 0.62, u)));
  },
  gold(v, s, u) { // it turns the corner, then closes the three groups like a bracket
    const f = s.fig, x = f.x + f.w * 0.9 + (v.phone ? 9 : 30), y = f.y + f.h * (0.255 + 0.58 * RANKS[2]), top = f.y + f.h * 0.085;
    lead(v, s, u, {
      x, y, down: x, tail: v.phone ? 0 : 0.5,
      after: (w) => { const a = (Math.min(1, w / 0.12) * Math.PI) / 2; put(x - 14 * Math.sin(a), w < 0.12 ? y - 14 + 14 * Math.cos(a) : mix(y - 14, top, (w - 0.12) / 0.88)); },
    });
  },
};
