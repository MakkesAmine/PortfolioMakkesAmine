import { TAU, out, put, seed } from '../math';
import { lead } from '../leader';
import { GOLD, type Kind, type Scene, type View } from '../types';

/** Rows of seats in three tiers. */
const row: Kind['shape'] = (v, s, n, u) => {
  const f = s.fig, t = n / (v.N - 1), tier = Math.min(2, Math.floor(t * 3)), r = 0.37 + 0.56 * t + tier * 0.035;
  const a = -Math.PI * 0.62 + seed(n).c * 0.5 + u * TAU, c = Math.cos(a), i = Math.sin(a), p = 2 / 2.7;
  const Rx = Math.min(f.w * 0.5, f.h * 0.92), Ry = Rx * 0.64;
  put(
    f.cx + Math.sign(c) * Math.abs(c) ** p * Rx * r,
    f.cy + f.h * 0.05 + Math.sign(i) * Math.abs(i) ** p * Ry * r - (r - 0.37) * f.h * 0.17,
    0.47 + 0.2 * tier + 0.07 * Math.sin(a * 2 + 0.6) + 0.06 * (t * 3 - tier),
  );
};
const block = (v: View) => Math.round(v.N * 0.4);
/** A seat of the block that was on sale: four rows of five. */
export const seat = (v: View, s: Scene, r: number, q: number) => row(v, s, block(v) + r * 2, (3.62 - seed(block(v) + r * 2).c * 0.5 + q * 0.03) / TAU + 0.31);

export const stadium: Kind = {
  light: [0.05, 1, 0.2, 0.72, 0.45, 0.9],
  shape: row,
  gold(v, s, u) {
    const n = block(v) + 3;
    row(v, s, n, (3.62 - seed(n).c * 0.5 + 0.06) / TAU + 0.31);
    lead(v, s, u, { x: out[0], y: out[1] });
  },
  marks(v, s, add) {
    for (let r = 0; r < 4; r++) for (let q = 0; q < 5; q++) { seat(v, s, r, q); add(out[0], out[1], GOLD, v.phone ? 1.7 : 2.6); }
  },
};
