import { test, expect } from '@playwright/test';
test('magazine filter, reading, related products and empty results', async ({ page }) => {
  await page.goto('/magazine');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('مجله دنتورا');
  await page.getByRole('link', { name: 'راهنمای خرید', exact: true }).first().click();
  await expect(page).toHaveURL(/topic=buying/);
  await expect(page.locator('.editorial-card')).toHaveCount(2);
  await page.getByRole('link', { name: /چطور ابزارهای دندان‌پزشکی را مقایسه کنیم/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'چطور ابزارهای دندان‌پزشکی را مقایسه کنیم؟',
  );
  await expect(page.getByRole('heading', { name: 'محصولات مرتبط' })).toBeVisible();
  await page.locator('.article-index a[href="#section-1"]').click();
  await expect(page).toHaveURL(/#section-1/);
  await page.goto('/magazine');
  await page.getByLabel('جست‌وجوی مجله').fill('ناشناخته-۱۲۳');
  await page.getByRole('button', { name: 'جست‌وجوی مقاله' }).click();
  await expect(page.getByText('مقاله‌ای پیدا نشد')).toBeVisible();
  await page.getByRole('link', { name: 'پاک‌کردن فیلتر' }).click();
  await expect(page.locator('.editorial-feature')).toBeVisible();
});
test('about, contact local form, FAQs and not-found recovery', async ({ page }) => {
  await page.goto('/about');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('انتخاب دقیق');
  await page.locator('main').getByRole('link', { name: 'راهنما و تماس با ما' }).click();
  await page.getByRole('button', { name: 'بررسی پیام نمایشی' }).click();
  await expect(page.getByLabel('نام نمایشی')).toBeFocused();
  await expect(page.getByText('موضوع پیام را انتخاب کنید.')).toBeVisible();
  await page.getByLabel('نام نمایشی').fill('کاربر آزمایشی');
  await page.getByLabel('موضوع', { exact: true }).selectOption({ label: 'راهنمای انتخاب محصول' });
  await page.getByLabel('پیام', { exact: true }).fill('این متن صرفاً جهت آزمایش فرم نوشته شده است.');
  await page.getByRole('button', { name: 'بررسی پیام نمایشی' }).click();
  await expect(page.getByRole('status')).toContainText('پیامی ارسال نشده است');
  await page.getByRole('button', { name: 'نوشتن پیام دیگر' }).click();
  await expect(page.getByLabel('پیام', { exact: true })).toBeEmpty();
  await page.getByText('آیا می‌توانم از دنتورا خرید واقعی انجام دهم؟').click();
  await expect(page.getByText('خیر. دنتورا یک فروشگاه آزمایشی است')).toBeVisible();
  await page.goto('/invalid-dentora-route');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('صفحه پیدا نشد');
  await page.getByRole('link', { name: 'بازگشت به خانه' }).click();
  await expect(page).toHaveURL(/\/$/);
});
