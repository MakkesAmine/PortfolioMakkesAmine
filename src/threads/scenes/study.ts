import { clamp, goldWave, mix, put, seed, smooth, wave } from '../math';
import { GOLD, type Kind, type Scene, type View } from '../types';

/** A case study is read from the disorder of the problem to the order of the measures. The limits leave a few loose ends. */
const gap = (v: View) => (v.phone ? 0.36 : 2.4);
const middle = (v: View, s: Scene) => (v.phone ? 13 : s.fig.cx);
/** The threads follow the reader: only the part on the screen is computed. */
const depth = (v: View, u: number) => v.scroll - 60 + u * (v.H + 120);

export const study: Kind = {
  live: true,
  light(v, s) {
    const read = clamp((v.scroll + v.H * 0.6 - s.sec.y) / s.sec.h);
    return [0.02, 0.4, 0.9 * (1 - smooth(0.05, 0.5, read)), 0.06, 0.5, 0.35 + 0.4 * read];
  },
  shape(v, s, n, u) {
    const p = s.parts, y = depth(v, u), q = seed(n), x = middle(v, s), room = v.phone ? 60 : s.fig.w * 0.95;
    const o = smooth(p.path!.y - 160, p.path!.y + p.path!.h * 0.5, y), loose = q.c < 0.14 ? smooth(p.limits!.y - 40, p.limits!.y + p.limits!.h, y) : 0;
    const tidy = x + (n - (v.N - 1) / 2) * gap(v);
    const c = mix(0.02 + q.c * 0.14, clamp(0.2 + (0.8 * (y - p.path!.y)) / (p.measures!.y - p.path!.y) + (q.c - 0.5) * 0.1), o);
    put(mix(x + wave(n, y, v.time, 1.9) * room, tidy, o) + loose * wave(n, y, v.time, 3) * room * 0.8, y, mix(c, 0.06, loose));
  },
  gold(v, s, u) {
    // It stops at the last measure: the whole thread is spread over what is left of the way
    const p = s.parts, first = s.stops[0]!, from = depth(v, 0), y = mix(from, clamp(s.stops.at(-1)!.cy, from + 1, depth(v, 1)), u);
    put(mix(middle(v, s) + goldWave(y, v.time, 1.7) * (v.phone ? 60 : s.fig.w) * 1.4, first.cx, smooth(p.path!.y - 220, first.cy - 10, y)), y);
  },
  marks(v, s, add) {
    for (const stop of s.stops) if (stop.cy > v.scroll - 20 && stop.cy < v.scroll + v.H + 20) add(stop.cx, stop.cy, GOLD, v.phone ? 5 : 7);
  },
  measure(s, el, box) {
    s.parts = Object.fromEntries([...el.querySelectorAll<HTMLElement>('[data-part]')].map((part) => [part.dataset.part!, box(part)]));
    s.stops = [...el.querySelectorAll<HTMLElement>('[data-stop]')].map((dot) => ({ ...box(dot), small: true }));
  },
};
