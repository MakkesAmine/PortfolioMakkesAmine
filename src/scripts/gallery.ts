import type { Threads } from '../threads/engine';

/** Time a set of pictures stays before the next one comes; longer when only one is on the screen. */
const STAY = 4000, STAY_PHONE = 5500;
/** After the hand of the reader, the strip waits before it moves again. */
const REST = 9000;

/** True while the reader goes through the page with the keyboard. After a click the focus stays on a button, but nobody is reading there. */
let keys = false;

/** The strips move by themselves, one picture at a time, and give way to whoever touches them. */
export function gallery(threads: Threads): void {
  addEventListener('keydown', (e) => { if (e.key === 'Tab') keys = true; });
  addEventListener('pointermove', () => { keys = false; }, { passive: true });
  addEventListener('pointerdown', () => { keys = false; }, { passive: true });
  const reels = [...document.querySelectorAll<HTMLElement>('.reel')].map((el) => reel(el, threads));
  const seen = new IntersectionObserver((all) => { for (const e of all) reels.find((r) => r.strip === e.target)?.show(e.intersectionRatio > 0.6); }, { threshold: [0, 0.6, 0.65] });
  const near = new IntersectionObserver((all) => { for (const e of all) if (e.isIntersecting) { e.target.querySelectorAll('img').forEach((img) => (img.loading = 'eager')); near.unobserve(e.target); } }, { rootMargin: '900px 0px' });
  reels.forEach((r) => { seen.observe(r.strip); near.observe(r.strip); });
}

function reel(el: HTMLElement, threads: Threads) {
  const strip = el.querySelector<HTMLElement>('.shots')!, line = el.querySelector<HTMLElement>('.line i')!, run = el.querySelector<HTMLButtonElement>('.run')!;
  let shown = false, over = false, stopped = false, timer = 0, rest = 0, mine = 0, x0 = 0, y0 = 0;
  const end = () => strip.scrollWidth - strip.clientWidth;
  const step = () => { const [a, b] = strip.children; return a && b ? b.getBoundingClientRect().left - a.getBoundingClientRect().left : strip.clientWidth; };
  const busy = () => over || stopped || !shown || document.hidden || threads.held() || !!document.querySelector('dialog[open]') || (keys && el.contains(document.activeElement));

  /** From the last picture the strip goes back to the first, and the other way round. */
  const go = (by: 1 | -1) => {
    const x = strip.scrollLeft, to = by > 0 ? (x > end() - 8 ? 0 : x + step()) : x < 8 ? end() : x - step();
    mine = performance.now() + 1500;
    strip.scrollTo({ left: to, behavior: threads.held() ? 'auto' : 'smooth' });
  };
  const plan = (wait = innerWidth <= 860 ? STAY_PHONE : STAY) => {
    clearTimeout(timer);
    if (shown && !stopped) timer = window.setTimeout(() => { if (!busy() && performance.now() > rest) go(1); plan(); }, wait);
  };
  const pause = () => { rest = performance.now() + REST; };
  const follow = () => {
    const part = Math.min(1, strip.clientWidth / strip.scrollWidth), at = end() > 0 ? strip.scrollLeft / end() : 0;
    line.style.transform = `translateX(${at * (1 - part) * 100}%) scaleX(${part})`;
  };

  // A move of the strip that does not come from here comes from the reader
  strip.addEventListener('scroll', () => { follow(); if (performance.now() > mine) pause(); }, { passive: true });
  new ResizeObserver(follow).observe(strip);
  // Only a mouse that moves is looking: the page may also have scrolled the pictures under a mouse left there
  strip.addEventListener('pointerenter', (e) => { x0 = e.clientX; y0 = e.clientY; });
  strip.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && (e.clientX !== x0 || e.clientY !== y0)) over = true; }, { passive: true });
  strip.addEventListener('pointerleave', () => { over = false; plan(); });
  el.querySelector('.back')!.addEventListener('click', () => { pause(); go(-1); });
  el.querySelector('.next')!.addEventListener('click', () => { pause(); go(1); });
  run.addEventListener('click', () => { stopped = !stopped; run.setAttribute('aria-pressed', String(stopped)); rest = 0; plan(600); });
  return { strip, show(on: boolean) { if (on !== shown) { shown = on; plan(); } } };
}
