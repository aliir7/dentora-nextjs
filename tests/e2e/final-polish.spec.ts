import { expect, test } from '@playwright/test';

test('route-aware navigation and accessible search', async ({ page }, info) => {
  await page.goto('/shop');
  const nav = page.getByRole('navigation', { name: 'ناوبری موبایل' });
  if (info.project.name === 'mobile') {
    await expect(nav.getByRole('link', { name: 'فروشگاه' })).toHaveAttribute('aria-current', 'page');
    await page.goto('/products/gloves');
    await expect(nav.getByRole('link', { name: 'فروشگاه' })).toHaveAttribute('aria-current', 'location');
    await nav.getByRole('link', { name: 'دستیار خرید' }).click();
    await expect(nav.getByRole('link', { name: 'دستیار خرید' })).toHaveAttribute('aria-current', 'page');
  } else {
    const menu = page.locator('.category-menu');
    const summary = menu.locator('summary');
    await summary.click();
    await expect(menu).toHaveAttribute('open', '');
    await page.keyboard.press('Escape');
    await expect(menu).not.toHaveAttribute('open', '');
    await expect(summary).toBeFocused();
    await summary.click();
    await page.locator('main h1').click();
    await expect(menu).not.toHaveAttribute('open', '');
    await summary.click();
    await menu.getByRole('link').first().click();
    await expect(menu).not.toHaveAttribute('open', '');
    await page.goto('/assistant');
    await expect(page.getByRole('navigation', { name: 'ناوبری اصلی' }).getByRole('link', { name: 'دستیار خرید' })).toHaveAttribute('aria-current', 'page');
    await expect(page.locator('.floating-ai')).toHaveCount(0);
  }
  await page.getByRole('button', { name: /جست‌وجوی محصول، برند یا تجهیزات/ }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: /جست‌وجوی محصول، برند یا تجهیزات/ })).toBeFocused();
});
