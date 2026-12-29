import { mix, out, put, smooth } from '../math';
import { GOLD, type Kind, type Link, type Scene, type View } from '../types';

/** The two ends of a link: it leaves the tool on the side of the project. */
const ends = (l: Link) => (l.from.x < l.to.x ? [l.from.x + l.from.w + 10, l.to.x - 14] : [l.from.x - 10, l.to.x + l.to.w + 14]) as [number, number];
const arrive = (l: Link) => l.to.cy + (l.rank - (l.many - 1) / 2) * Math.min(5, (l.to.h * 0.9) / l.many);
const line = (l: Link, u: number, tone: number, off = 0) => { const [a, b] = ends(l); put(mix(a, b, u), mix(l.from.cy + off, arrive(l) + off * 0.4, smooth(0.05, 0.95, u)), tone); };

/** Each thread ties a tool to a project where it serves. The tool under the pointer shines. */
export const tools: Kind = {
  light: [0.02, 0.2, 0.25, 0.5, 0.45, 1],
  shape(v: View, s: Scene, n: number, u: number) {
    const many = s.links.length, i = Math.floor((n * many) / v.N), l = s.links[i]!, first = Math.ceil((i * v.N) / many);
    line(l, u, l.tool === s.lit ? GOLD : 0.5 + 0.42 * u, (n - first) * 2.2);
  },
  gold(_v, s, u) { line(s.links.find((l) => l.tool === s.lit) ?? s.links[0]!, u, 0); },
  marks(v, s, add) { for (const l of s.links) if (l.tool === s.lit) { line(l, 1, 0); add(out[0], out[1], GOLD, v.phone ? 5 : 7); } },
  measure(s, el, box) {
    const to = new Map([...el.querySelectorAll<HTMLElement>('[data-project]')].map((p) => [p.dataset.project!, box(p)]));
    const links = [...el.querySelectorAll<HTMLElement>('[data-tool]')].flatMap((t, tool) => { const from = box(t); return t.dataset.tool!.split(' ').map((slug) => ({ from, to: to.get(slug)!, tool, rank: 0, many: 1 })); });
    // Threads that reach the same side of a project are spread, in the order of the tools
    for (const project of to.values()) for (const side of [true, false]) {
      const same = links.filter((l) => l.to === project && l.from.x < l.to.x === side).sort((a, b) => a.from.cy - b.from.cy);
      same.forEach((l, i) => { l.rank = i; l.many = same.length; });
    }
    s.links = links;
  },
};
