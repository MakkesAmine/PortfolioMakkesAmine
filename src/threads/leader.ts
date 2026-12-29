import { clamp, mix, put, smooth } from './math';
import type { Scene, View } from './types';

interface Target {
  x: number;
  y: number;
  /** On a phone the number is above the figure: where the thread leaves it. */
  down?: number;
  /** Share of the thread that goes on inside the figure, and what it does there. */
  tail?: number;
  after?: (w: number) => void;
}

/** The golden thread of a project: from the number in the text to its evidence in the figure. */
export function lead(v: View, s: Scene, u: number, to: Target): void {
  const c = s.chip, tail = to.tail ?? 0;
  const sx = v.phone ? (to.down ?? (s.flip ? c.x + c.w - 22 : c.x + 22)) : s.flip ? c.x : c.x + c.w;
  const sy = v.phone ? c.y + c.h : c.cy;
  if (tail && to.after && u > 1 - tail) return to.after((u - 1 + tail) / tail);
  const p = tail ? clamp(u / (1 - tail)) : u;
  if (v.phone) return put(mix(sx, to.x, smooth(0, 1, p)), mix(sy, to.y, p));
  // Between the text and the figure, the thread first leaves the words, then turns
  const turn = s.flip ? smooth(0, 1, p) : smooth(s.edge - 26, to.x, mix(sx, to.x, p));
  put(mix(sx, to.x, p), mix(sy, to.y, turn));
}
