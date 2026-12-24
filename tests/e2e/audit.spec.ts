import { expect, test } from '@playwright/test';
test('RTL layout fits the supported widths', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'Explicit viewport matrix');
  test.setTimeout(90000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      '/',
      '/shop',
      '/products/gloves',
      '/magazine',
      '/assistant',
      '/contact',
      '/compare',
    ]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        path + ' ' + width,
      ).toBeLessThanOrEqual(width);
      await expect(page.locator('main h1')).toHaveCount(1);
    }
  }
});
test('small screens defer WebGL until the implant is in view', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'Mobile behavior');
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto('/');
  const viewer = page.locator('.implant');
  await expect(viewer.locator('img')).toBeVisible();
  await expect(viewer.getByRole('button', { name: 'نمایش سه‌بعدی' })).toBeVisible();
  await expect(viewer.locator('canvas')).toHaveCount(0);
  await viewer.scrollIntoViewIfNeeded();
  await expect(viewer).toHaveAttribute('data-live', 'true', { timeout: 20000 });
});
test('keyboard story navigation returns focus and local pages are noindex', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const story = page.locator('.story-button').first();
  await story.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('Escape');
  await expect(story).toBeFocused();
  for (const path of [
    '/checkout',
    '/orders',
    '/cart',
    '/favorites',
    '/compare',
    '/assistant',
    '/design-system',
  ]) {
    await page.goto(path);
    await expect(page.locator('meta[name=robots]').first()).toHaveAttribute('content', /noindex/);
  }
});
