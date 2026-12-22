import { test, expect } from '@playwright/test';
test('story advances automatically; pause prevents advancing', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'تازه‌ها', exact: true }).click();
  const heading = page.getByRole('dialog').getByRole('heading');
  await expect(heading).toHaveText('ایمپلنت', { timeout: 8000 });
  await page.getByRole('button', { name: 'توقف پخش' }).click();
  await page.waitForTimeout(5300);
  await expect(heading).toHaveText('ایمپلنت');
});
test('live results and mock OTP', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'باز کردن جست‌وجو' }).click();
  await page.getByRole('textbox', { name: 'جست‌وجوی محصولات' }).fill('توربین');
  await expect(
    page
      .getByRole('dialog')
      .getByRole('link', { name: /توربین/ })
      .first(),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await page.goto('/login');
  await page.getByLabel('شماره موبایل').fill('۰۹۱۲۳۴۵۶۷۸۹');
  await page.getByRole('button', { name: 'دریافت کد ورود' }).click();
  await page.getByLabel('کد ورود').fill('۱۲۳۴۵۶');
  await page.getByRole('button', { name: 'تأیید و ورود' }).click();
  await expect(page).toHaveURL(/profile/);
  await expect(
    page.getByRole('heading', { name: 'حساب کاربری من' }),
  ).toBeVisible();
});

test('primary pages stay within the viewport', async ({ page }) => {
  for (const width of [390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/', '/shop', '/products/turbine', '/assistant', '/login']) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        route + ' at ' + width + 'px',
      ).toBeTruthy();
    }
  }
});

test('shop favorites and comparison show feedback', async ({ page }) => {
  await page.goto('/shop');
  const firstProduct = page.locator('.shop-grid .product-card').first();
  const favorite = firstProduct.getByRole('button', { name: 'علاقه‌مندی' });
  const compare = firstProduct.getByRole('button', { name: 'مقایسه محصول' });
  await favorite.click();
  await expect(favorite).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('به علاقه‌مندی‌ها اضافه شد')).toBeVisible();
  await compare.click();
  await expect(compare).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('به مقایسه اضافه شد')).toBeVisible();
  await expect(page.getByRole('link', { name: 'مشاهده مقایسه' })).toBeVisible();
});
