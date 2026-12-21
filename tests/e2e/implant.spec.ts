import { test, expect } from '@playwright/test';

test('interactive implant, assembly, zoom and reset', async ({ page }) => {
  await page.goto('/');
  const viewer = page.locator('.implant');
  await viewer.scrollIntoViewIfNeeded();
  await expect(viewer).toHaveAttribute('data-live', 'true', { timeout: 15000 });
  const action = (name: string) => viewer.getByRole('button', { name, exact: true });
  await action('مونتاژ قطعات').click();
  await expect(action('تفکیک قطعات')).toBeVisible();
  await action('چرخش به راست').click();
  await action('بزرگ‌نمایی').click();
  await expect(action('کوچک‌نمایی')).toBeVisible();
  await action('بازنشانی نما').click();
  await expect(action('مونتاژ قطعات')).toBeVisible();
  await expect(viewer.getByText('روکش سرامیکی')).toBeVisible();
  await viewer
    .locator('canvas')
    .evaluate((canvas) => canvas.dispatchEvent(new Event('webglcontextlost')));
  await expect(viewer.getByText('نمای ثابت ایمپلنت')).toBeVisible();
});

test('reduced motion keeps the poster until explicit request', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(
    page.locator('.implant').getByRole('button', { name: 'نمایش سه‌بعدی', exact: true }),
  ).toBeVisible();
  await expect(page.locator('.implant canvas')).toHaveCount(0);
});

test('missing WebGL retains poster', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: function (type: string, ...args: unknown[]) {
        return type === 'webgl2' ? null : Reflect.apply(original, this, [type, ...args]);
      },
    });
  });
  await page.goto('/');
  await page.locator('.implant').scrollIntoViewIfNeeded();
  await expect(page.getByText('نمای ثابت ایمپلنت')).toBeVisible();
  await expect(page.locator('.implant img')).toBeVisible();
});
