import { mix, put, smooth, wave } from '../math';
import { lead } from '../leader';
import type { Kind } from '../types';

/** One lane per car; a rental is a stretch of the lane, from its start to its end. */
export const LANES: [number, number][][] = [
  [[0.03, 0.2], [0.26, 0.47], [0.55, 0.92]],
  [[0, 0.32], [0.4, 0.62], [0.7, 0.86]],
  [[0.1, 0.24], [0.3, 0.72], [0.8, 1]],
  [[0.44, 0.84]],
  [[0, 0.14], [0.22, 0.52], [0.6, 0.78]],
  [[0.08, 0.42], [0.5, 0.64], [0.72, 0.98]],
  [[0, 0.24], [0.34, 0.58], [0.66, 1]],
  [[0.14, 0.36], [0.46, 0.8]],
];
/** The car that ten people want: nine requests stop there. */
export const GATE = 3;

export const calendar: Kind = {
  live: true,
  ends: true,
  light: [-0.02, 0.5, 0.75, 0.35, 0.3, 0.8],
  shape(v, s, n, u) {
    const f = s.fig, per = v.N / LANES.length, l = Math.min(LANES.length - 1, Math.floor(n / per)), j = n - l * per - (per - 1) / 2;
    const step = f.h / LANES.length, middle = f.y + (l + 0.5) * step;
    if (l === GATE) {
      const p = u * (0.345 + (4 - Math.abs(j)) * 0.006), o = smooth(0.02, 0.34, p);
      return put(f.x + p * f.w, mix(middle + wave(n, p * f.w, v.time, 1.4) * step * 1.6, middle + j * 4.6, o), 0.02 + 0.26 * o);
    }
    let swell = 0.1, c = 0.5;
    LANES[l]!.forEach(([a, b], m) => {
      const e = smooth(a - 0.012, a + 0.05, u) * (1 - smooth(b - 0.05, b + 0.012, u));
      if (e > 0.001) { swell = Math.max(swell, e); c = 0.58 + ((l * 3 + m * 5) % 7) * 0.062; }
    });
    put(f.x + u * f.w, middle + (j * swell * step * 0.72) / per, c);
  },
  gold(v, s, u) {
    const f = s.fig, y = f.y + ((GATE + 0.5) * f.h) / LANES.length, down = s.chip.x + s.chip.w - 22, x = v.phone ? down : f.x + f.w * 0.84;
    lead(v, s, u, { x, y, tail: 0.45, after: (w) => put(mix(x, f.x + f.w * 0.36, w), y) });
  },
};
