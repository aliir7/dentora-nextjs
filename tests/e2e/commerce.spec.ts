import { test, expect } from '@playwright/test';
test('favorites and independent comparison persist', async ({ page }) => {
  await page.goto('/products/gloves');
  await page.getByRole('button', { name: 'علاقه‌مندی', exact: true }).first().click();
  await page.getByRole('button', { name: 'مقایسه محصول', exact: true }).first().click();
  await page.goto('/products/composite');
  await page.getByRole('button', { name: 'مقایسه محصول', exact: true }).first().click();
  await page.goto('/favorites');
  await expect(
    page.getByRole('link', { name: 'دستکش نیتریل بدون پودر', exact: true }).first(),
  ).toBeVisible();
  await page.goto('/compare');
  await expect(page.getByRole('table')).toBeVisible();
  await page.reload();
  await expect(page.getByRole('table')).toBeVisible();
  await page.getByRole('button', { name: 'پاک کردن انتخاب‌ها' }).click();
  await expect(page.getByText('فهرست مقایسه خالی است.')).toBeVisible();
});
test('checkout coupon and order tracking persist', async ({ page }) => {
  await page.goto('/products/gloves');
  await page.getByRole('button', { name: 'نمای نزدیک' }).click();
  await page.getByRole('button', { name: 'بزرگ‌نمایی تصویر' }).click();
  await page.getByRole('button', { name: 'افزایش تعداد انتخابی' }).click();
  await page.getByRole('button', { name: 'افزودن به سبد خرید', exact: true }).first().click();
  await page.getByRole('link', { name: 'مشاهده سبد خرید' }).click();
  await page.getByRole('link', { name: 'ادامه فرایند خرید' }).click();
  await page.getByRole('radio', { name: /ارسال سریع/ }).check();
  await page.getByLabel('کد تخفیف', { exact: true }).fill('DENTORA10');
  await page.getByRole('button', { name: 'اعمال', exact: true }).click();
  await expect(page.getByText('۸۶۲٬۰۰۰ تومان', { exact: true })).toBeVisible();
  await page.getByLabel('کد تخفیف', { exact: true }).fill('INVALID');
  await expect(page.getByText('۹۴۰٬۰۰۰ تومان', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'اعمال', exact: true }).click();
  await expect(page.getByText('کد تخفیف معتبر نیست.')).toBeVisible();
  await page.getByLabel('کد تخفیف', { exact: true }).fill('DENTORA10');
  await page.getByRole('button', { name: 'اعمال', exact: true }).click();
  await expect(page.getByRole('button', { name: 'ثبت سفارش نمایشی' })).toBeDisabled();
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'ثبت سفارش نمایشی' }).click();
  await expect(page.getByText('سفارش نمایشی ثبت شد')).toBeVisible();
  await page.getByRole('button', { name: 'شبیه‌سازی مرحله بعد' }).click();
  await expect(page.locator('[aria-current=step]')).toHaveText('آماده‌سازی');
  await page.reload();
  await expect(page.locator('[aria-current=step]')).toHaveText('آماده‌سازی');
  await page.goto('/cart');
  await expect(page.getByText('سبد خرید شما خالی است')).toBeVisible();
});
test('invalid saved quantities never enter the order total', async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      'dentora-cart',
      JSON.stringify({
        version: 0,
        state: { quantities: { gloves: 1, chair: 0.1, turbine: 400, unknown: 3 } },
      }),
    ),
  );
  await page.goto('/cart');
  await expect(page.locator('.cart-count')).toHaveText('۱');
  await expect(page.locator('main article')).toHaveCount(1);
  await page.goto('/orders?order=unknown');
  await expect(page.getByText('این سفارش در مرورگر شما پیدا نشد.')).toBeVisible();
});
