import { readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';

/** Every address of the built site, as given to the search engines. */
export const PAGES = [...readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]!).pathname);
export const STUDIES = PAGES.filter((p) => p.startsWith('/work/'));

/** Collects what the browser complains about, and what leaves the site. */
export function listen(page: Page): string[] {
  const bad: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') bad.push(m.text()); });
  page.on('pageerror', (e) => bad.push(e.message));
  page.on('request', (r) => { const u = new URL(r.url()); if (u.protocol.startsWith('http') && u.hostname !== '127.0.0.1') bad.push(`leaves the site: ${r.url()}`); });
  return bad;
}
/** Puts an element at the top of the screen, at once. */
export async function goTo(page: Page, selector: string, off = -110): Promise<void> {
  await page.evaluate(([q, o]) => {
    document.documentElement.style.scrollBehavior = 'auto';
    scrollTo(0, document.querySelector(q)!.getBoundingClientRect().top + scrollY + o);
  }, [selector, off] as const);
}
