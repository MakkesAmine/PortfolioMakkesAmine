import { clamp, goldWave, mix, put, seed, smooth, wave } from '../math';
import type { Kind } from '../types';

/** The list of projects: one bundle under each row. A row left out by the filter keeps its disorder. */
export const index: Kind = {
  live: true,
  ends: true,
  light: [-0.05, 0.5, 0.7, 0.95, 0.5, 0.7],
  shape(v, s, n, u) {
    const per = v.N / s.rows.length, r = Math.min(s.rows.length - 1, Math.floor(n / per)), j = n - r * per, row = s.rows[r]!, q = seed(n);
    const keep = 1 - row.dim, end = mix(row.x + row.w * (0.05 + q.e * 0.1), row.x + row.w * (0.8 + q.e * 0.2), keep);
    const x = -10 + u * (end + 10), o = smooth(-6, row.x + 6, x), y = row.y + row.h - 22 + (j - per / 2) * (v.phone ? 1.5 : 1.35);
    put(x, mix(row.y + row.h / 2 + wave(n, x, v.time, 3) * row.h * 1.15, y, o), mix(0.02 + q.c * 0.1, clamp(0.25 + 0.75 * (x / v.W) + (q.c - 0.5) * 0.1), keep));
  },
  gold(v, s, u) {
    const r = s.rows[s.lit] ?? s.rows[0]!, x = -10 + u * (r.x + r.w + 10), o = smooth(0, r.x + 4, x);
    put(x, mix(r.y + r.h / 2 + goldWave(x, v.time, 1) * 120, r.y + r.h - 22, o));
  },
  measure(s, el, box) {
    s.rows = [...el.querySelectorAll<HTMLElement>('.rows > li')].map((li) => { const out = li.classList.contains('out'); return { ...box(li), out, dim: out ? 1 : 0 }; });
  },
};
