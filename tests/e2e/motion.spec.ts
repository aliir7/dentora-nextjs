import { expect, test } from '@playwright/test';

test('RTL story gestures, focus, cart feedback and reduced motion', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const story = page.getByRole('button', { name: 'تازه‌ها', exact: true });
  await story.click();
  const title = page.getByRole('dialog').getByRole('heading');
  await page.keyboard.press('ArrowLeft');
  await expect(title).toHaveText('ایمپلنت');
  const box = await page.locator('.story-frame').boundingBox();
  if (!box) throw Error('Missing story frame');
  await page.mouse.move(box.x + 30, box.y + 55);
  await page.mouse.down();
  await page.mouse.move(box.x + 140, box.y + 55);
  await page.mouse.up();
  await expect(title).toHaveText('تجهیز مطب');
  await page.keyboard.press('Escape');
  await expect(story).toBeFocused();
  await expect(story).toHaveAttribute('data-seen', 'true');
  await expect(page.locator('.showroom-layer')).toHaveCSS('transform', 'none');
  const add = page.locator('.product-card .product-add').first();
  await add.click();
  await expect(add).toHaveAttribute('data-added', 'true');
  await expect(page.locator('.cart-count')).toHaveText('۱');
  await expect(add).toHaveAttribute('data-added', 'false');
});

test('section reveal and showroom depth respond to scroll', async ({
  page,
}) => {
  await page.goto('/');
  const panel = page.locator('.showroom-panel');
  await panel.evaluate((el) =>
    el.scrollIntoView({ block: 'center', behavior: 'instant' }),
  );
  await expect(panel.locator('img')).toBeVisible();
  await expect(panel.getByRole('heading')).toBeVisible();
  await expect(page.locator('.showroom-layer')).not.toHaveCSS(
    'transform',
    'none',
  );
  await page
    .locator('#guide')
    .evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
  await expect(page.locator('#guide')).toHaveAttribute('data-entered', 'true');
});
