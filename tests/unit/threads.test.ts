import { describe, expect, it } from 'vitest';
import { FOUND } from '../../src/threads/scenes/match';
import { GATE, LANES } from '../../src/threads/scenes/calendar';
import { HIT, REVENUE } from '../../src/data/revenue';
import { KINDS } from '../../src/threads/scenes';
import { PROJECTS } from '../../src/data/projects';
import { out, rnd } from '../../src/threads/math';
import { GOLD, RING } from '../../src/threads/types';
import { seat } from '../../src/threads/scenes/stadium';
import { tip } from '../../src/threads/scenes/bars';
import { box, scene, view } from './stage';

const at = (draw: () => void): [number, number, number] => { draw(); return [...out]; };

describe.each([['desktop', false], ['phone', true]])('on a %s', (_, phone) => {
  const v = view(phone);

  it.each(Object.keys(KINDS))('%s puts every point somewhere', (name) => {
    const s = scene(name, v);
    for (let u = 0; u <= 1; u += 0.05) {
      for (let n = 0; n < v.N; n++) {
        const [x, y, c] = at(() => s.kind.shape(v, s, n, u));
        expect(Number.isFinite(x + y + c), `thread ${n} at ${u}`).toBe(true);
        expect(Math.abs(x)).toBeLessThan(v.W * 3);
        expect(c).toBeLessThanOrEqual(1.1);
      }
      const [x, y] = at(() => s.kind.gold(v, s, u));
      expect(Number.isFinite(x + y), `golden thread at ${u}`).toBe(true);
    }
  });

  it('draws bars as long as the values', () => {
    const s = scene('bars', v), start = tip(v, s, 0) - at(() => s.kind.shape(v, s, 0, 0))[0], per = Math.floor(v.N / 10);
    REVENUE.forEach(({ value }, b) => {
      const [x0] = at(() => s.kind.shape(v, s, b * per, 0)), [x1] = at(() => s.kind.shape(v, s, b * per, 1));
      expect((x1 - x0) / start).toBeCloseTo(value / REVENUE[0]!.value, 6);
    });
  });

  it('leads the golden thread to the end of the quoted bar', () => {
    const s = scene('bars', v);
    expect(at(() => s.kind.gold(v, s, 1))[0]).toBeCloseTo(tip(v, s, HIT), 6);
  });

  it('leads the golden thread to one of the twenty seats', () => {
    const s = scene('stadium', v), seats: [number, number][] = [];
    s.kind.marks!(v, s, (x, y) => seats.push([x, y]));
    expect(seats).toHaveLength(20);
    expect(new Set(seats.map(String)).size).toBe(20);
    const [x, y] = at(() => s.kind.gold(v, s, 1)), near = Math.min(...seats.map(([a, b]) => Math.hypot(a - x, b - y)));
    expect(near).toBeLessThan(phone ? 8 : 14);
    expect(Number.isFinite(at(() => seat(v, s, 0, 0))[0])).toBe(true);
  });

  it('stops nine requests at the gate and lets the golden one through', () => {
    const s = scene('calendar', v), per = v.N / LANES.length, stops = Array.from({ length: per }, (_, j) => at(() => s.kind.shape(v, s, GATE * per + j, 1))[0]);
    if (!phone) expect(stops).toHaveLength(9);
    const rental = LANES[GATE]![0]!, gate = s.fig.x + s.fig.w * rental[0];
    for (const x of stops) expect(x).toBeLessThan(gate);
    if (!phone) expect(at(() => s.kind.gold(v, s, 0.55))[0]).toBeGreaterThan(gate);
  });

  it('ends the path on an open ring, after every other stop', () => {
    const s = scene('path', v), marks: [number, number][] = [];
    s.kind.marks!(v, s, (x, _y, tone) => marks.push([x, tone]));
    expect(marks.at(-1)![1]).toBe(RING);
    expect(marks.filter(([, tone]) => tone === GOLD)).toHaveLength(phone ? 0 : s.stops.length - 1);
    expect(Math.max(...marks.map(([x]) => x))).toBe(marks.at(-1)![0]);
  });

  it('ties each tool to its project, and lights the one that is pointed at', () => {
    const s = scene('tools', v, { lit: 1 });
    const threads = Array.from({ length: v.N }, (_, n) => ({ a: at(() => s.kind.shape(v, s, n, 0)), b: at(() => s.kind.shape(v, s, n, 1)) }));
    expect(threads.some((t) => t.a[2] === GOLD)).toBe(true);
    expect(threads.filter((t) => t.a[2] === GOLD).length).toBeLessThan(v.N);
    for (const t of threads) expect(Math.abs(t.b[1] - s.links[0]!.to.cy)).toBeLessThan(40);
  });

  it('has a thread for every link between a tool and a project', () => {
    expect(PROJECTS.reduce((sum, p) => sum + p.tools.length, 0)).toBeLessThanOrEqual(v.N);
  });

  it('follows the reader of a case study, down to the last measure', () => {
    const column = [0, 1, 2, 3].map((i) => ({ ...box(460, 1300 + i * 90, 0, 0), small: true }));
    const s = scene('study', v, { stops: column }), end = column.at(-1)!;
    expect(at(() => s.kind.gold({ ...v, scroll: end.cy - v.H / 2 }, s, 1)).slice(0, 2)).toEqual([end.cx, end.cy]);
    const far = { ...v, scroll: end.cy + 3000 };
    expect(at(() => s.kind.gold(far, s, 1))[1]).toBeLessThan(far.scroll);
  });
});

it('draws the same threads at each visit', () => {
  expect([rnd(0), rnd(1), rnd(71)].map((x) => x.toFixed(6))).toEqual([rnd(0), rnd(1), rnd(71)].map((x) => x.toFixed(6)));
  expect(new Set(Array.from({ length: 1000 }, (_, i) => rnd(i))).size).toBe(1000);
});

it('shows as many skills as the text says', () => {
  const gethired = PROJECTS.find((p) => p.scene === 'match')!;
  expect(gethired.claim.gold.en).toBe(`${FOUND.filter((f) => f >= 0).length} of the ${FOUND.length} skills`);
});

it('quotes the figure of its bar', () => {
  const agent = PROJECTS.find((p) => p.scene === 'bars')!;
  expect(Number(agent.claim.gold.en.replaceAll(',', ''))).toBe(REVENUE[HIT]!.value);
});
