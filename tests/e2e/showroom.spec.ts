import { expect, test } from '@playwright/test';

test('chair camera, tracked markers, focus, upholstery and lamp', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  const panel = page.locator('#showroom');
  const button = (name: string) => panel.getByRole('button', { name, exact: true });
  await panel.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await panel.getByRole('button', { name: 'نمایش سه‌بعدی یونیت' }).click();
  await expect(panel).toHaveAttribute('data-mode', 'ready', { timeout: 20000 });
  const pin = button('نمای نزدیک چراغ معاینه');
  await expect(pin).toBeVisible();
  const before = await pin.getAttribute('style');
  await button('چرخش یونیت به چپ').click();
  await expect.poll(() => pin.getAttribute('style')).not.toBe(before);
  await button('بازنشانی دوربین یونیت').click();
  await pin.click();
  await expect(button('چراغ معاینه')).toHaveAttribute('aria-pressed', 'true');
  await expect(panel).toContainText('بازوی مفصلی');
  await button('سینی ابزار').focus();
  await page.keyboard.press('Enter');
  await expect(panel).toContainText('چهار جایگاه ابزار');
  await button('روکش سبز دریایی').click();
  await expect(button('روکش سبز دریایی')).toHaveAttribute('aria-pressed', 'true');
  await button('چراغ یونیت').click();
  await expect(button('چراغ یونیت')).toHaveAttribute('aria-pressed', 'false');
  await button('بازنشانی دوربین یونیت').click();
  await expect(panel.locator('.unit-marker:visible')).toHaveCount(4);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await panel
    .locator('canvas')
    .evaluate((canvas) => canvas.dispatchEvent(new Event('webglcontextlost')));
  await expect(panel).toHaveAttribute('data-mode', 'fallback');
  await expect(panel.getByRole('link', { name: 'مشاهده محصول' })).toHaveAttribute(
    'href',
    '/products/chair',
  );
  expect(errors).toEqual([]);
});

test('chair poster respects reduced motion and WebGL loss', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: function (type: string, ...args: unknown[]) {
        return type === 'webgl2' ? null : Reflect.apply(original, this, [type, ...args]);
      },
    });
  });
  await page.goto('/#showroom');
  const panel = page.locator('#showroom');
  await expect(panel.locator('canvas')).toHaveCount(0);
  await panel.getByRole('button', { name: 'نمایش سه‌بعدی یونیت' }).click();
  await expect(panel).toHaveAttribute('data-mode', 'fallback');
  await expect(panel.locator('img')).toBeVisible();
  await panel.getByRole('link', { name: 'مشاهده محصول' }).click();
  await expect(page).toHaveURL(/products\/chair/);
});

test('scroll and direct dragging change the camera without page overflow', async ({
  page,
  isMobile,
}) => {
  await page.goto('/');
  const panel = page.locator('#showroom');
  await panel.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await panel.getByRole('button', { name: 'نمایش سه‌بعدی یونیت' }).click();
  await expect(panel).toHaveAttribute('data-mode', 'ready', { timeout: 20000 });
  const pin = panel.getByRole('button', { name: 'نمای نزدیک پدال کنترل' });
  const pos = () => pin.evaluate((el) => el.getBoundingClientRect().x);
  const x = await pos();
  await page.evaluate(() => window.scrollBy({ top: -170, behavior: 'instant' }));
  await expect.poll(async () => Math.abs((await pos()) - x)).toBeGreaterThan(3);
  const stage = (await panel.locator('.unit-model').boundingBox())!;
  const from = stage.x + stage.width * 0.22,
    y = stage.y + stage.height * 0.6;
  const start = await pos();
  if (isMobile) {
    const c = await page.context().newCDPSession(page);
    await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: from, y }] });
    await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from + 105, y }] });
    await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  } else {
    await page.mouse.move(from, y);
    await page.mouse.down();
    await page.mouse.move(from + 105, y, { steps: 4 });
    await page.mouse.up();
  }
  await expect.poll(async () => Math.abs((await pos()) - start)).toBeGreaterThan(6);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
