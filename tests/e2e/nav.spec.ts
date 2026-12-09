import { test, expect } from '@playwright/test';

test.describe('navigation', () => {
  test('renders only the launched sections and their links', async ({ page }) => {
    await page.goto('/');
    for (const id of ['hero', 'about', 'speakers', 'schedule', 'venue', 'partners', 'organisers', 'contact']) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
    await expect(page.locator('[data-nav-link="venue"]').first()).toBeAttached();
    // sponsors are flagged off: partners shows the role partners and collaborators only
    await expect(page.locator('#partners [data-collab] [data-logo]')).toHaveCount(5);
    await expect(page.locator('#partners [data-tier]')).toHaveCount(0);
  });

  test('lineup shows announced speakers, and fills to the lineup total with teasers', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#speakers [data-speaker]')).toHaveCount(9);
    await expect(page.locator('#speakers [data-teaser]')).toHaveCount(0);
    await expect(page.locator('#speakers [data-slide]')).toHaveCount(9);
  });

  test('schedule lists both days, with the parallel workshops in one slot', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#schedule [data-day]')).toHaveCount(2);
    await expect(page.locator('#schedule [data-session]')).toHaveCount(18);
    await expect(page.locator('#schedule .slot--parallel .item')).toHaveCount(2);
    await expect(page.locator('#schedule')).toContainText('Solomon Staby');
  });

  test('nav link scrolls to its section', async ({ page, isMobile }) => {
    await page.goto('/');
    await page.waitForFunction(() => document.documentElement.dataset.ready === 'true', null, { timeout: 15_000 });
    await page.waitForSelector('header[data-island-ready]', { state: 'attached' });
    if (isMobile) {
      await page.getByRole('button', { name: 'Menu' }).click();
      await page.locator('#menu [data-nav-link="organisers"]').click();
    } else {
      await page.locator('header [data-nav-link="organisers"]').click();
    }
    await expect
      .poll(async () => page.evaluate(() => Math.round(document.getElementById('organisers')!.getBoundingClientRect().top)), { timeout: 8_000 })
      .toBeLessThan(140);
    await expect(page.locator('header [data-nav-link="organisers"]')).toHaveClass(/is-active/);
  });

  test('mobile menu opens, traps Escape, and closes', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only');
    await page.goto('/');
    await page.waitForFunction(() => document.documentElement.dataset.ready === 'true', null, { timeout: 15_000 });
    await page.waitForSelector('header[data-island-ready]', { state: 'attached' });
    const toggle = page.getByRole('button', { name: 'Menu' });
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#menu')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#menu')).toBeHidden();
  });
});

test('mobile menu link plays the transit and lands on the section', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await page.goto('/');
  await page.waitForFunction(() => document.documentElement.dataset.ready === 'true', null, { timeout: 15_000 });
  await page.waitForSelector('header[data-island-ready]', { state: 'attached' });
  await page.locator('header [data-nav-toggle]').click();
  await page.locator('#menu [data-nav-link="organisers"]').click();
  await expect(page.locator('[data-menu-transit]')).toBeVisible();
  await expect(page.locator('[data-transit-label]')).toHaveText('Organisers');
  await expect(page.locator('#menu')).toBeHidden({ timeout: 6_000 });
  const top = await page.evaluate(() => Math.round(document.getElementById('organisers')!.getBoundingClientRect().top));
  expect(top).toBeLessThan(140);
  await expect(page.locator('header [data-nav-toggle]')).toHaveAttribute('aria-expanded', 'false');
});
