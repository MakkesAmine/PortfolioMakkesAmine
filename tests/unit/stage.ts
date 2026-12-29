import type { Box, Scene, View } from '../../src/threads/types';
import { KINDS } from '../../src/threads/scenes';

export const box = (x: number, y: number, w: number, h: number): Box => ({ x, y, w, h, cx: x + w / 2, cy: y + h / 2 });

/** A page without a browser: the same boxes the engine would have measured. */
export function view(phone: boolean): View {
  return phone ? { W: 390, H: 844, N: 48, M: 80, phone, time: 3, intro: 1, scroll: 1000 } : { W: 1440, H: 900, N: 72, M: 110, phone, time: 3, intro: 1, scroll: 1000 };
}
export function scene(name: string, v: View, more: Partial<Scene> = {}): Scene {
  const top = 1000, text = v.phone ? box(20, top, 350, 500) : box(80, top + 100, 480, 500);
  const from = box(100, top + 200, 80, 30), right = box(v.W - 160, top + 240, 90, 30);
  return {
    name, kind: KINDS[name]!, sec: box(0, top, v.W, 900), fig: v.phone ? box(20, top + 560, 350, 330) : box(650, top + 120, 700, 560),
    chip: v.phone ? box(20, top + 510, 150, 34) : box(80, top + 300, 150, 40), edge: text.x + text.w, flip: false,
    tag: box(v.phone ? 20 : 800, top + 600, 240, 50), query: box(v.phone ? 54 : 700, top + 300, 300, 120),
    rows: [0, 1, 2, 3].map((i) => ({ ...box(80, top + 200 + i * 110, v.W - 160, 90), out: false, dim: 0 })),
    stops: [0, 1, 2, 3].map((i) => ({ ...box(80 + i * 180, top + 300 + i * 90, 150, 200), small: i === 1 })),
    links: [
      { from, to: right, tool: 0, rank: 0, many: 2 },
      { from: box(100, top + 260, 60, 30), to: right, tool: 1, rank: 1, many: 2 },
      { from: box(v.W - 60, top + 400, 50, 30), to: right, tool: 2, rank: 0, many: 1 },
    ],
    parts: { problem: box(500, top, 700, 200), path: box(500, top + 200, 700, 300), decisions: box(500, top + 500, 700, 100), measures: box(500, top + 600, 700, 150), limits: box(500, top + 750, 700, 150) },
    lit: 0, at: top + 400, hold: 200, ...more,
  };
}
