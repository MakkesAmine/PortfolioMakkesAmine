import { clamp, ease, goldWave, mix, out, seed, wave } from './math';
import { painter, type Painter } from './render';
import { KINDS } from './scenes';
import { GOLD, type Box, type Scene, type View } from './types';

/** One set of threads draws every figure of the page. A figure says where each thread goes when it is in order; between two figures they tangle, then settle. */
export interface Threads {
  scene(name: string): Scene | undefined;
  /** Computes a figure again after a choice of the reader. */
  touch(name: string): void;
  hold(on: boolean): void;
  held(): boolean;
}

const root = document.documentElement;
const less = matchMedia('(prefers-reduced-motion: reduce)');
const NONE: Box = { x: 0, y: 0, w: 0, h: 0, cx: 0, cy: 0 };

export function start(canvas: HTMLCanvasElement): Threads {
  const view: View = { W: 0, H: 0, N: 72, M: 110, phone: false, time: 0, intro: 0, scroll: 0 };
  const hand = { x: -999, y: -999, force: 0 };
  let paint: Painter | null = painter(canvas);
  let scenes: Scene[] = [], sheet = new Float32Array(0);
  let now = 0, dirty = true, calm = false, running = false, last = 0, began = 0;
  const frozen = () => less.matches || calm;

  // ---- Positions of the page, measured once per layout, never while scrolling
  const box = (el: Element): Box => {
    const r = el.getBoundingClientRect(), y = r.top + scrollY;
    return { x: r.left, y, w: r.width, h: r.height, cx: r.left + r.width / 2, cy: y + r.height / 2 };
  };
  const keep = (s: Scene) => {
    const { N, M } = view;
    s.kept = undefined;
    if (s.kind.live) return;
    const kept = new Float32Array(N * M * 3);
    for (let n = 0; n < N; n++) for (let m = 0; m < M; m++) { s.kind.shape(view, s, n, m / (M - 1)); kept.set(out, (n * M + m) * 3); }
    s.kept = kept;
  };
  function measure() {
    view.W = root.clientWidth;
    view.H = innerHeight;
    view.phone = innerWidth <= 860;
    view.N = view.phone ? 48 : 72;
    view.M = view.phone ? 80 : 110;
    view.scroll = scrollY;
    const before = new Map(scenes.map((s) => [s.name, s.lit]));
    scenes = [...document.querySelectorAll<HTMLElement>('[data-scene]')].flatMap((el) => {
      const name = el.dataset.scene!, kind = KINDS[name];
      if (!kind) return [];
      const find = (q: string) => { const e = el.querySelector(q); return e ? box(e) : NONE; };
      const sec = box(el), fig = el.querySelector('[data-fig]') ? find('[data-fig]') : sec, tell = find('.tell');
      const s: Scene = {
        name, kind, sec, fig, edge: tell.x + tell.w, flip: el.classList.contains('flip'),
        chip: find(view.phone ? '.mini' : '[data-gold]'), tag: find('[data-tag]'), query: find('.query'),
        rows: [], stops: [], links: [], parts: {}, lit: before.get(name) ?? 0, at: fig.cy, hold: view.H * 0.3,
      };
      kind.measure?.(s, el, box);
      if (name === 'hero') { s.at = view.H / 2; s.hold = view.H * 0.12; }
      if (name === 'contact') s.at = Math.min(sec.cy, root.scrollHeight - view.H / 2);
      if (name === 'index' || name === 'tools') s.hold = Math.min(fig.h / 2, view.H * 0.4);
      if (name === 'study') { s.at = sec.cy; s.hold = Math.max(view.H * 0.3, sec.h / 2 - view.H * 0.3); }
      return [s];
    });
    paint?.size(view.W, Math.min(devicePixelRatio || 1, 2), view.N, view.M, view.phone);
    sheet = new Float32Array((view.N + 1) * view.M * 4);
    scenes.forEach(keep);
    dirty = true;
  }

  // ---- Where the page is: a whole number on a figure, a fraction between two
  function target(): number {
    const y = scrollY + view.H / 2;
    for (let i = 0; i < scenes.length - 1; i++) {
      const a = scenes[i]!, b = scenes[i + 1]!, from = a.at + a.hold, to = Math.max(b.at - b.hold, from + 40);
      if (y < from) return i;
      if (y < to) return i + (y - from) / (to - from);
    }
    return Math.max(0, scenes.length - 1);
  }

  function place(s: Scene, n: number, m: number) {
    if (!s.kept) return s.kind.shape(view, s, n, m / (view.M - 1));
    const k = (n * view.M + m) * 3;
    out[0] = s.kept[k]!; out[1] = s.kept[k + 1]!; out[2] = s.kept[k + 2]!;
  }

  function draw() {
    if (!paint || !scenes.length) return;
    const { W, H, N, M, time, phone } = view;
    const i = Math.min(Math.floor(now), scenes.length - 1), A = scenes[i]!, B = scenes[Math.min(i + 1, scenes.length - 1)]!;
    const f = now - i, s = f * f * (3 - 2 * f), knot = f > 0 && f < 1 ? Math.sin(Math.PI * f) ** 1.25 : 0, quiet = frozen();
    const fade = quiet && knot > 0 ? Math.abs(1 - 2 * f) : 1 - 0.5 * knot, only = quiet ? (f < 0.5 ? A : B) : f === 0 ? A : null;
    const top = scrollY, mid = top + H / 2, k = 1584 / Math.max(W, 700);
    const hx = hand.x, hy = hand.y + top, R2 = 150 * 150, kx = Math.min(1, knot * 1.15), ky = Math.min(1, knot * 1.08);
    view.scroll = top;
    let w = 0;
    for (let n = 0; n < N; n++) for (let m = 0; m < M; m++) {
      place(only ?? A, n, m);
      let [x, y, c] = out;
      if (!only) {
        place(B, n, m);
        x = mix(x, out[0], s); y = mix(y, out[1], s); c = mix(c, out[2], s);
        const wx = -20 + (m / (M - 1)) * (W + 40);
        x = mix(x, wx, kx); y = mix(y, mid + wave(n, wx, time, k) * H, ky); c = mix(c, 0.04 + 0.34 * seed(n).c, knot);
      }
      if (hand.force > 0) {
        const dx = x - hx, dy = y - hy, d = dx * dx + dy * dy;
        if (d < R2) {
          const e = (1 - d / R2) ** 2 * hand.force * 44;
          y += e * Math.sin(n * 2.4 + time * 2.2 + m * 0.21);
          x += e * 0.5 * Math.cos(n * 1.7 + time * 1.7);
          if (c >= 0) c = Math.max(0, c - e * 0.014);
        }
      }
      sheet[w++] = x; sheet[w++] = y - top; sheet[w++] = c; w++;
    }
    // The golden thread is the last row of the table
    const grow = A.name === 'hero' && f === 0 ? clamp((view.intro - 0.35) / 0.65) : 1;
    let gx = 0, gy = 0;
    for (let m = 0; m < M; m++) {
      const u = (m / (M - 1)) * grow;
      (only ?? A).kind.gold(view, only ?? A, u);
      gx = out[0]; gy = out[1];
      if (!only) {
        B.kind.gold(view, B, u);
        gx = mix(gx, out[0], s); gy = mix(gy, out[1], s);
        const wx = -20 + u * (W + 40);
        gx = mix(gx, wx, knot * 0.7); gy = mix(gy, mid + goldWave(wx, time, 1) * H * 1.2, knot * 0.7);
      }
      sheet[w++] = gx; sheet[w++] = gy - top; w += 2;
    }

    const spots: number[] = [], S = only ?? A, has = (x: Scene) => (x.kind.ends ? 1 : 0), endsAlpha = only ? has(S) * fade : mix(has(A), has(B), s) * (1 - knot);
    if (endsAlpha > 0.02) for (let n = 0; n < N; n++) { const q = ((n + 1) * M - 1) * 4; spots.push(sheet[q]!, sheet[q + 1]!, sheet[q + 2]!, phone ? 1.9 : 2.5); }
    const ends = spots.length / 4;
    if (only || knot < 0.05) {
      if (S.kind.marks) S.kind.marks(view, S, (x, y, tone, size) => spots.push(x, y - top, tone, size));
      else spots.push(gx, gy - top, GOLD, phone ? 6 : 8);
    }
    const light = (x: Scene) => (typeof x.kind.light === 'function' ? x.kind.light(view, x) : x.kind.light), la = light(only ?? A), lb = light(only ?? B);
    const li = (q: 0 | 1 | 2 | 3 | 4 | 5) => mix(la[q], lb[q], s), hot = phone && (S.name === 'hero' || S.name === 'contact');
    paint.draw({
      W, scroll: top, time, sheet, spots, ends, endsAlpha, alpha: fade, goldAlpha: quiet ? fade : 1, golden: grow > 0, mess: quiet ? 0 : knot * 0.75,
      warm: [W * (hot ? 0.5 : li(0)), H * (hot ? 0.05 : li(1)), li(2)], cool: [W * li(3), H * li(4), li(5)],
    });
  }

  function frame(ms: number) {
    if (!paint) { running = false; return; }
    // The time of a frame may be slightly before the call that asked for it: never go back
    const dt = clamp((ms - last) / 1000, 0.001, 0.05), quiet = frozen(), goal = target(), near = Math.abs(goal - now) < 0.0008;
    last = ms;
    now = near || quiet ? goal : now + (goal - now) * (1 - Math.exp(-dt * 8.5));
    if (!quiet) { view.time += dt; hand.force *= Math.exp(-dt * 2.4); if (hand.force < 0.004) hand.force = 0; }
    if (view.intro < 1) view.intro = quiet ? 1 : Math.min(1, ease((ms - began) / 1900));
    let moving = false;
    for (const s of scenes) for (const r of s.rows) {
      const to = r.out ? 1 : 0;
      if (Math.abs(to - r.dim) > 0.002) { r.dim = quiet ? to : r.dim + (to - r.dim) * (1 - Math.exp(-dt * 9)); moving = true; }
    }
    draw();
    dirty = false;
    const live = !quiet && scenes[Math.round(now)]?.kind.live;
    if (!document.hidden && (!near || moving || hand.force > 0 || view.intro < 1 || live)) requestAnimationFrame(frame);
    else running = false;
    if (dirty) wake();
  }
  function wake() {
    if (running || !paint) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }

  const relay = () => { measure(); wake(); };
  root.classList.toggle('plain', !paint);
  // A phone may take the graphics card away from a page in the background: the drawing comes back with it
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); paint = null; });
  canvas.addEventListener('webglcontextrestored', () => { paint = painter(canvas); root.classList.toggle('plain', !paint); relay(); });
  // Touch the threads and they tangle, leave them and they settle
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const speed = Math.hypot(e.clientX - hand.x, e.clientY - hand.y);
    hand.x = e.clientX; hand.y = e.clientY; hand.force = clamp(hand.force + speed / 260);
    wake();
  }, { passive: true });
  addEventListener('scroll', wake, { passive: true });
  document.addEventListener('visibilitychange', wake);
  less.addEventListener('change', wake);
  document.fonts.ready.then(() => {
    measure();
    now = target();
    began = performance.now();
    if (now > 0.5 || frozen() || scenes[0]?.name !== 'hero') view.intro = 1;
    new ResizeObserver(relay).observe(document.body);
    wake();
  });

  return {
    scene: (name) => scenes.find((s) => s.name === name),
    touch(name) { const s = scenes.find((x) => x.name === name); if (s) keep(s); wake(); },
    hold(on) { calm = on; wake(); },
    held: frozen,
  };
}
