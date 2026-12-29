import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { PAGES, listen } from './pages';

// Without the entrance of the first screen, the pages can be read at once
test.use({ contextOptions: { reducedMotion: 'reduce' } });

for (const path of [...PAGES, '/nowhere/']) {
  test(`${path} is clean`, async ({ page }) => {
    const bad = listen(page), lost = path === '/nowhere/';
    const answer = await page.goto(path);
    expect(answer!.status()).toBe(lost ? 404 : 200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('html')).toHaveAttribute('lang', path.startsWith('/fr/') ? 'fr' : 'en');
    expect((await page.title()).length).toBeGreaterThan(20);
    expect((await page.locator('meta[name=description]').getAttribute('content'))!.length).toBeGreaterThan(20);

    // Nothing sticks out on the side
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

    // WCAG 2.2, level AA
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`)).toEqual([]);
    expect(bad.filter((b) => !(lost && b.includes('404')))).toEqual([]);
  });
}

test('no link inside the site is broken', async ({ page, request }) => {
  const known = new Map<string, Set<string>>(), wrong: string[] = [];
  const ids = async (path: string) => {
    if (!known.has(path)) {
      const r = await request.get(path);
      if (!r.ok() && path !== '/nowhere/') wrong.push(path);
      known.set(path, new Set([...(await r.text()).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]!)));
    }
    return known.get(path)!;
  };
  for (const file of ['/share.jpg', '/favicon.svg', '/robots.txt']) expect((await request.get(file)).status(), file).toBe(200);
  for (const path of [...PAGES, '/nowhere/']) {
    await page.goto(path);
    const links = await page.locator('a[href]').evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href));
    for (const href of new Set(links)) {
      const u = new URL(href);
      if (u.hostname !== '127.0.0.1') { if (!['https:', 'mailto:'].includes(u.protocol)) wrong.push(`${path}: ${href}`); continue; }
      const there = await ids(u.pathname);
      if (u.hash && !there.has(u.hash.slice(1))) wrong.push(`${path}: ${u.pathname}${u.hash}`);
    }
  }
  expect(wrong).toEqual([]);
});
