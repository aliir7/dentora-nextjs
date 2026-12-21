import { expect, test } from '@playwright/test';

test('RTL foundation and interactive components', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/design-system');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fa');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  expect(
    await page.evaluate(async () => {
      await document.fonts.ready;
      const font = getComputedStyle(document.body).fontFamily;
      return (
        font.toLowerCase().includes('dastkhat') &&
        [...document.fonts].some(
          (face) => face.status === 'loaded' && face.family.toLowerCase().includes('dastkhat'),
        )
      );
    }),
  ).toBeTruthy();
  await page.getByRole('button', { name: 'افزودن به علاقه‌مندی‌ها' }).click();
  await expect(page.getByRole('button', { name: 'حذف از علاقه‌مندی‌ها' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.getByRole('button', { name: 'افزودن به سبد' }).click();
  await page.getByRole('button', { name: 'جزئیات' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'جزئیات' })).toBeFocused();
  await page.getByLabel('نام محصول').fill('ایمپلنت');
  await page.getByRole('button', { name: 'جست‌وجو', exact: true }).click();
  await expect(page.getByText('ایمپلنت دندان', { exact: true })).toBeVisible();
  await page.getByLabel('نام محصول').fill('ناموجود-abc');
  await page.getByRole('button', { name: 'جست‌وجو', exact: true }).click();
  await expect(page.getByText('محصولی پیدا نشد')).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
  ).toBeTruthy();
  expect(errors).toEqual([]);
});
