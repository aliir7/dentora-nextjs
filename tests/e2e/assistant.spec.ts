import { test, expect } from '@playwright/test';

test('assistant entry, query parsing, context and cart', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  const input = page.getByRole('textbox', { name: 'نیاز خود را وارد کنید' });
  await input.fill('مواد مصرفی تا ۲ میلیون');
  await page.getByRole('button', { name: 'دریافت پیشنهاد' }).click();
  await expect(page).toHaveURL(/assistant/);
  const items = page.locator('.smart-product');
  await expect(items).toHaveCount(3);
  await expect(items.first()).toContainText('دستکش نیتریل');
  const message = page.getByRole('textbox', { name: 'پیام به دستیار' });
  await message.fill('تا ۵۰۰ هزار تومان');
  await page.getByRole('button', { name: 'ارسال پیام' }).click();
  const recent = page.locator('.smart-turn').last();
  await expect(recent.locator('.smart-product')).toHaveCount(1);
  await expect(recent).toContainText('دستکش نیتریل');
  await recent.getByRole('button', { name: 'افزودن به سبد خرید' }).click();
  await expect(page.locator('.cart-count')).toHaveText('۱');
  await page.getByRole('button', { name: 'گفت‌وگوی جدید' }).click();
  await expect(page.locator('.smart-turn')).toHaveCount(0);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
  ).toBeTruthy();
  expect(errors).toEqual([]);
});

test('compare selected products and read summaries', async ({ page }) => {
  await page.goto('/assistant?q=' + encodeURIComponent('ابزار دندان‌پزشکی'));
  const checkboxes = page.getByRole('checkbox', { name: 'مقایسه' });
  await expect(checkboxes).toHaveCount(2);
  await checkboxes.first().check();
  await checkboxes.last().check();
  await page.getByRole('button', { name: 'مقایسه انتخابی', exact: true }).click();
  await expect(page.getByRole('table', { name: 'مقایسه محصولات نمونه' })).toBeVisible();
  await page.getByRole('textbox', { name: 'پیام به دستیار' }).fill('نظرات توربین');
  await page.getByRole('button', { name: 'ارسال پیام' }).click();
  const summary = page.getByRole('region', { name: 'خلاصه نظرات نمونه' });
  await expect(summary).toContainText('قیمت بالا');
  await summary.locator('summary').click();
  await expect(summary.getByText('طراحی دسته راحت است', { exact: false })).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
  ).toBeTruthy();
  await page.goto('/products/turbine');
  await expect(page.getByRole('region', { name: 'خلاصه نظرات نمونه' })).toContainText('۴ نظر ساختگی');
});
