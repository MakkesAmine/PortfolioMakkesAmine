import { HIT, REVENUE } from '../../data/revenue';
import { mix, put } from '../math';
import { lead } from '../leader';
import type { Kind, Scene, View } from '../types';

const ROWS = REVENUE.length;
/** Where the bars start, after their names, and the room they have. */
const room = (v: View, s: Scene) => { const x = s.fig.x + (v.phone ? 112 : 168); return { x, w: s.fig.x + s.fig.w - x - 8 }; };
/** The end of a bar: its length is the true value. */
export const tip = (v: View, s: Scene, b: number): number => { const r = room(v, s); return r.x + (r.w * REVENUE[b]!.value) / REVENUE[0]!.value; };

export const bars: Kind = {
  ends: true,
  light: [0, 0.9, 0.15, 0.85, 0.4, 0.9],
  shape(v, s, n, u) {
    const per = Math.floor(v.N / ROWS), b = Math.min(ROWS - 1, Math.floor(n / per)), j = Math.min(n - b * per, per - 1) - (per - 1) / 2, step = s.fig.h / ROWS;
    put(mix(room(v, s).x, tip(v, s, b), u), s.fig.y + (b + 0.5) * step + (j * step * 0.62) / per, 0.52 + 0.46 * u);
  },
  gold(v, s, u) {
    const start = room(v, s).x, x = v.phone ? start : s.fig.x + 6, y = s.fig.y + ((HIT + 0.5) * s.fig.h) / ROWS;
    lead(v, s, u, { x, y, down: start, tail: 0.55, after: (w) => put(mix(x, tip(v, s, HIT), w), y) });
  },
};
