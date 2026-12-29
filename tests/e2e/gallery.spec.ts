import { expect, test, type Page } from '@playwright/test';
import { goTo } from './pages';

const reel = (page: Page) => page.locator('.reel').first();
const at = (page: Page) => reel(page).locator('.shots').evaluate((el) => Math.round(el.scrollLeft));

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await goTo(page, '.reel', -140);
});

test('the pictures pass by themselves, and stop for a button', async ({ page }) => {
  expect(await reel(page).locator('.shot').count()).toBeGreaterThanOrEqual(6);
  await expect.poll(() => at(page), { timeout: 9000 }).toBeGreaterThan(100);
  const run = reel(page).locator('.run');
  await run.click();
  await page.mouse.move(5, 5);
  await expect(run).toHaveAttribute('aria-pressed', 'true');
  await page.waitForTimeout(1200);
  const x = await at(page);
  await page.waitForTimeout(6500);
  expect(await at(page)).toBe(x);
});

test('the arrows go round, in both directions', async ({ page }) => {
  await reel(page).locator('.back').click();
  await expect.poll(() => reel(page).locator('.shots').evaluate((el) => el.scrollWidth - el.clientWidth - el.scrollLeft)).toBeLessThan(3);
  await reel(page).locator('.next').click();
  await expect.poll(() => at(page)).toBeLessThan(3);
});

test('every picture is there when its turn comes', async ({ page }) => {
  await expect.poll(() => reel(page).locator('.shot img').evaluateAll((all) => all.every((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0))).toBe(true);
});

test('a picture opens large, and gives the focus back', async ({ page }) => {
  const shot = reel(page).locator('.shot').nth(1), zoom = page.locator('#zoom'), count = await reel(page).locator('.shot').count();
  await shot.click();
  await expect(zoom).toBeVisible();
  await expect(zoom.locator('.rank')).toHaveText(`2 / ${count}`);
  await page.keyboard.press('ArrowRight');
  await expect(zoom.locator('.rank')).toHaveText(`3 / ${count}`);
  await page.keyboard.press('ArrowLeft');
  await expect(zoom.locator('.words')).toHaveText((await shot.locator('span').textContent())!);
  await page.keyboard.press('Escape');
  await expect(zoom).toBeHidden();
  await expect(shot).toBeFocused();
});

const moves = async (page: Page, within: number) => { const x = await at(page); await expect.poll(async () => Math.abs((await at(page)) - x), { timeout: within }).toBeGreaterThan(100); };

test('the pictures pass again after pause then play', async ({ page }) => {
  const run = reel(page).locator('.run');
  await run.click();
  await run.click();
  await expect(run).toHaveAttribute('aria-pressed', 'false');
  await moves(page, 4000);
});

test('the pictures pass again after an arrow', async ({ page }) => {
  await reel(page).locator('.next').click();
  await page.waitForTimeout(1500);
  await moves(page, 17000);
});

test('the pictures pass again after one was opened', async ({ page }) => {
  await reel(page).locator('.shot').first().click();
  await page.locator('#zoom .shut').click();
  await page.mouse.move(5, 5);
  await moves(page, 17000);
});

test('the pictures pass under a mouse that does not move, and wait for one that does', async ({ page, isMobile }) => {
  test.skip(isMobile, 'a phone has no mouse');
  await page.evaluate(() => scrollBy(0, -600));
  await page.mouse.move(700, 330);
  await page.mouse.wheel(0, 600);
  await moves(page, 9000);
  await page.mouse.move(720, 340, { steps: 4 });
  await page.waitForTimeout(1200);
  const x = await at(page);
  await page.waitForTimeout(6000);
  expect(await at(page)).toBe(x);
});
