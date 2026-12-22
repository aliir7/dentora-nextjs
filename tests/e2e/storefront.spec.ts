import { expect, test } from '@playwright/test';

test('storefront stories, search, product navigation and local cart', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'دقت در هر',
  );
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await page.getByRole('button', { name: 'ایمپلنت', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'استوری بعدی' }).click();
  await expect(page.getByRole('dialog').getByRole('heading')).toHaveText(
    'تجهیز مطب',
  );
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByRole('button', { name: 'باز کردن جست‌وجو' }).click();
  await page.getByRole('textbox', { name: 'جست‌وجوی محصولات' }).fill('ایمپلنت');
  await page
    .getByRole('button', { name: 'جست‌وجو', exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/shop/);
  await expect(
    page.getByText('کیت ایمپلنت تیتانیومی', { exact: true }),
  ).toBeVisible();
  await page
    .getByRole('link', { name: 'کیت ایمپلنت تیتانیومی', exact: true })
    .last()
    .click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'کیت ایمپلنت تیتانیومی',
  );
  await page
    .getByRole('button', { name: 'افزودن به سبد خرید' })
    .first()
    .click();
  await page.getByRole('link', { name: 'مشاهده سبد خرید' }).click();
  await expect(
    page.getByRole('link', { name: 'کیت ایمپلنت تیتانیومی', exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole('link', { name: 'کیت ایمپلنت تیتانیومی', exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'حذف محصول' }).click();
  await expect(page.getByText('سبد خرید شما خالی است')).toBeVisible();
  await page.goto('/');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBeTruthy();
  expect(errors).toEqual([]);
});
