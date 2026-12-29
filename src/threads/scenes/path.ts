import { clamp, goldWave, mix, out, put, seed, smooth, wave } from '../math';
import { GOLD, RING, type Kind, type Scene, type View } from '../types';

/** The golden thread goes on past the degree and ends on an open ring: the next chapter. */
const last = (v: View, s: Scene) => (v.phone ? v.W * 0.93 : s.stops.at(-1)!.x + 8);

export const path: Kind = {
  live: true,
  light: [-0.05, 0.5, 0.9, 1, 0.5, 1],
  shape(v, s, n, u) {
    const f = s.fig, x = -10 + u * (v.W + 20), o = smooth(-0.02 * v.W, 0.24 * v.W, x);
    put(x, mix(f.cy + wave(n, x, v.time, 1.3) * f.h * 0.62, f.cy + (n - (v.N - 1) / 2) * (v.phone ? 1.7 : 2.1), o), clamp((x / v.W) * 1.02 + (seed(n).c - 0.5) * 0.12));
  },
  gold(v, s, u) {
    const f = s.fig, x = -10 + u * (last(v, s) + 10), o = smooth(-0.02 * v.W, 0.2 * v.W, x);
    put(x, mix(f.cy + goldWave(x, v.time, 1.3) * f.h * 0.9, f.cy, o));
  },
  marks(v, s, add) {
    if (!v.phone) for (const stop of s.stops.slice(0, -1)) { path.gold(v, s, (stop.x + 18) / (last(v, s) + 10)); add(out[0], out[1], GOLD, stop.small ? 5 : 8); }
    path.gold(v, s, 1);
    add(out[0], out[1], RING, v.phone ? 7 : 10);
  },
  measure(s, el, box) {
    s.stops = [...el.querySelectorAll<HTMLElement>('.steps > li')].map((li) => ({ ...box(li), small: li.classList.contains('stage') }));
  },
};
