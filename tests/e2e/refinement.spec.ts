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
