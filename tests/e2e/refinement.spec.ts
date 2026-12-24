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

test('product review form, score ordering and account panel', async ({ page }) => {
  await page.goto('/products/implant-kit');
  await page.getByLabel('مرتب‌سازی').selectOption('low');
  await expect(page.locator('.review-quote').first()).toContainText('۴ از ۵');
  await page.getByRole('button', { name: 'ثبت نظر', exact: true }).click();
  await page.getByLabel('متن نظر').fill('نظر آزمایشی من درباره بسته‌بندی');
  await page.getByRole('button', { name: 'ثبت نظر آزمایشی' }).click();
  await expect(page.getByText('نظر آزمایشی من درباره بسته‌بندی')).toBeVisible();
  await page.reload();
  await expect(page.getByText('نظر آزمایشی من درباره بسته‌بندی')).toBeVisible();
  await page.goto('/login');
  await page.getByLabel('شماره موبایل').fill('09123456789');
  await page.getByRole('button', { name: 'دریافت کد ورود' }).click();
  await page.getByLabel('کد ورود').fill('۱۲۳۴۵۶');
  await expect(page.locator('.otp-cells span')).toHaveCount(6);
  await page.getByRole('button', { name: 'تأیید و ورود' }).click();
  await expect(page.getByRole('heading', { name: 'حساب کاربری من' })).toBeVisible();
  await expect(page.locator('.profile-quick').getByRole('link', { name: /مقایسه محصولات/ })).toBeVisible();
  await page.getByRole('button', { name: 'خروج', exact: true }).click();
  await expect(page).toHaveURL(/login/);
});

test('opened stories request a sharp full-size image rather than the thumbnail', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const story = page.getByRole('button', { name: 'تازه‌ها', exact: true });
  await expect(story.locator('img')).toHaveAttribute('sizes', '86px');
  await story.click();
  const dialog = page.getByRole('dialog');
  for (let i = 0; i < 8; i++) {
    const image = dialog.locator('.story-preview img');
    await expect(image).toHaveAttribute('sizes', /100vw - 32px/);
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 200)).toBe(true);
    if (i < 7) await dialog.getByRole('button', { name: 'استوری بعدی' }).click();
  }
});
