import { expect, test } from '@playwright/test';
import { STUDIES, goTo } from './pages';

const calm = { reducedMotion: 'reduce' } as const;

test('the name and the photo make one card', async ({ page, isMobile }) => {
  test.skip(isMobile, 'on a phone the name is beside the photo');
  for (const width of [900, 1100, 1440, 1900]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.waitForTimeout(1900);
    const photo = (await page.locator('.portrait').boundingBox())!, name = (await page.locator('h1 .tag').boundingBox())!;
    expect(Math.abs(photo.x - name.x), `left at ${width}`).toBeLessThan(1);
    expect(Math.abs(photo.width - name.width), `width at ${width}`).toBeLessThan(1);
    expect(Math.abs(photo.y + photo.height - name.y), `gap at ${width}`).toBeLessThan(1.5);
    expect(await page.locator('h1 .tag').evaluate((el) => el.scrollWidth <= el.clientWidth), `the name fits at ${width}`).toBe(true);
  }
});

test('the path ends on the next chapter, which leads to the contact', async ({ page }) => {
  await page.goto('/');
  const last = page.locator('.steps > li').last();
  await expect(last).toHaveClass(/next/);
  await last.getByRole('link').click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator('#contact h2')).toBeInViewport();
});

test('the contact opens an e-mail and copies the address', async ({ page, context, isMobile }) => {
  if (!isMobile) await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  const write = page.locator('#contact').getByRole('link', { name: 'Write to me' }), address = await page.locator('.mail a').textContent();
  expect(address).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]+$/);
  await expect(write).toHaveAttribute('href', `mailto:${address}`);
  if (isMobile) return;
  await page.getByRole('button', { name: 'Copy' }).click();
  await expect(page.getByRole('button', { name: 'Copied' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(address);
});

test('the filter counts its rows and stays in the address', async ({ page }) => {
  await page.goto('/#work');
  const all = await page.locator('.rows > li').count(), devops = await page.locator('.rows > li[data-role~="devops"]').count();
  await expect(page.locator('#count')).toHaveText(`(${all} rows)`);
  await page.locator('input[value=devops]').check();
  await expect(page.locator('#count')).toHaveText(`(${devops} rows)`);
  await expect(page.locator('.rows > li.out')).toHaveCount(all - devops);
  await page.reload();
  await expect(page.locator('input[value=devops]')).toBeChecked();
  await expect(page.locator('#count')).toHaveText(`(${devops} rows)`);
});

test('the other language opens at the same place', async ({ page }) => {
  await page.goto('/?role=ai');
  await goTo(page, '#path');
  await page.getByRole('link', { name: 'français' }).click();
  await expect(page).toHaveURL(/\/fr\/\?role=ai#path$/);
  await expect(page.locator('#path h2')).toBeInViewport();
});

test('a tool shows the projects where it serves', async ({ page }) => {
  await page.goto('/#tools');
  await page.locator('[data-tool]', { hasText: 'Kafka' }).click();
  await expect(page.locator('#tool')).toHaveText('Kafka');
  await expect(page.locator('#tool-count')).toHaveText('(1 row)');
  await expect(page.locator('[data-project].lit')).toHaveText('Blaugrana');
});

test('each project leads to its case study, and each study to the next', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('article.project')).toHaveCount(STUDIES.length);
  await page.getByRole('link', { name: 'Read the case study' }).first().click();
  const first = new URL(page.url()).pathname;
  for (let i = 0; i < STUDIES.length; i++) await page.locator('.more a').first().click();
  expect(new URL(page.url()).pathname).toBe(first);
});

test('the threads move, until they are told to hold still', async ({ page }) => {
  const same = async () => {
    const clip = { x: 0, y: 90, width: 330, height: 200 }, a = await page.screenshot({ clip });
    await page.waitForTimeout(500);
    return a.equals(await page.screenshot({ clip }));
  };
  await page.goto('/');
  await page.waitForTimeout(2600);
  expect(await same()).toBe(false);
  await page.locator('#calm').click();
  await page.waitForTimeout(600);
  expect(await same()).toBe(true);
  await page.goto('/fr/');
  await expect(page.locator('#calm')).toHaveAttribute('aria-pressed', 'true');
});

test('the keyboard reaches the content first', async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('everything can be read, and no button is left without effect', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1 .tag')).toBeVisible();
    await expect(page.locator('.steps > li').last()).toBeVisible();
    await expect(page.locator('#contact h2')).toBeVisible();
    for (const q of ['#calm', '.where', '.drive', '.copy', '.fig']) await expect(page.locator(q).first()).toBeHidden();
  });
});

test('without a graphics card the page keeps its words and its pictures', async ({ page }) => {
  await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; });
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/plain/);
  await expect(page.locator('.project h2').first()).toBeVisible();
  await expect(page.locator('.shot img').first()).toBeVisible();
  for (const q of ['#calm', '.fig', '.made']) await expect(page.locator(q).first()).toBeHidden();
  expect(errors).toEqual([]);
});

test.describe('for a reader who asked for less motion', () => {
  test.use({ contextOptions: calm });
  test('nothing moves by itself', async ({ page }) => {
    await page.goto('/');
    await goTo(page, '.reel');
    const x = await page.locator('.shots').first().evaluate((el) => el.scrollLeft);
    await page.waitForTimeout(6500);
    expect(await page.locator('.shots').first().evaluate((el) => el.scrollLeft)).toBe(x);
  });
});

test('the threads come back when the graphics card was taken away', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await page.waitForTimeout(2200);
  const lit = async () => (await page.locator('#threads').screenshot({ animations: 'allow' })).length;
  const before = await lit();
  await page.evaluate(async () => {
    const lose = document.querySelector<HTMLCanvasElement>('#threads')!.getContext('webgl2')!.getExtension('WEBGL_lose_context')!;
    lose.loseContext();
    await new Promise((r) => setTimeout(r, 400));
    lose.restoreContext();
  });
  await page.waitForTimeout(1200);
  expect(await lit()).toBeGreaterThan(before * 0.7);
  await expect(page.locator('html')).not.toHaveClass(/plain/);
  expect(errors).toEqual([]);
});

test('nothing sticks out, from the smallest phone to the widest screen', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the widths are set here');
  for (const path of ['/', '/fr/', STUDIES[0]!, `/fr${STUDIES[0]!}`]) {
    await page.goto(path);
    for (const width of [320, 360, 414, 600, 768, 861, 1000, 1100, 1241, 1440, 1900, 2560]) {
      await page.setViewportSize({ width, height: 800 });
      const out = await page.evaluate(() => {
        const W = document.documentElement.clientWidth, inside = (el: Element) => el.closest('.shots, .unseen, .skip, dialog, .in:not(main .in)');
        const wide = [...document.querySelectorAll('main *')].filter((el) => !inside(el)).filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && (r.right > W + 1 || r.left < -1) && getComputedStyle(el).position !== 'absolute'; });
        return { page: document.documentElement.scrollWidth - W, wide: wide.map((el) => `${el.tagName}.${el.className}`).slice(0, 5) };
      });
      expect(out, `${path} at ${width}`).toEqual({ page: 0, wide: [] });
    }
  }
});
