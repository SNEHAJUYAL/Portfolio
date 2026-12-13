import { expect, test } from '@playwright/test';
import { gotoPage, skipIntro, watchErrors } from './helpers';

test.describe('intro gate', () => {
  test('first visit shows the sound choice and SOUND OFF dismisses it', async ({ page }) => {
    await page.goto('/');
    const gate = page.getByRole('dialog', { name: 'Welcome' });
    await expect(gate).toBeVisible();
    await page.getByRole('button', { name: /SOUND OFF/ }).click();
    await expect(gate).toBeHidden();
    await expect(page.getByRole('heading', { level: 1, name: /Sneha/ })).toBeVisible();
  });

  test('Escape also dismisses the gate', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('dialog', { name: 'Welcome' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Welcome' })).toBeHidden();
  });
});

test.describe('routing', () => {
  test.beforeEach(async ({ page }) => skipIntro(page));

  test('home renders with no console errors or failed requests', async ({ page }) => {
    const errors = watchErrors(page);
    await gotoPage(page);
    await expect(page).toHaveTitle(/Sneha Juyal/);
    await expect(page.getByRole('heading', { level: 1, name: /Sneha/ })).toBeVisible();
    await expect(page.locator('#projects')).toBeAttached();
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
  });

  test('volume tabs switch pages and update the URL', async ({ page }) => {
    await gotoPage(page);
    await page.getByRole('button', { name: 'Vol.2 Beyond' }).click();
    await expect(page).toHaveURL(/#\/beyond$/);
    await expect(page.getByRole('heading', { name: 'Leadership' })).toBeVisible();
    await page.getByRole('button', { name: 'Vol.3 🎮' }).click();
    await expect(page).toHaveURL(/#\/games$/);
    await expect(page.getByRole('heading', { name: /GAME/ })).toBeVisible();
  });

  test('refreshing a nested route keeps the page (no 404)', async ({ page, request }) => {
    expect((await request.get('/')).status()).toBe(200);
    for (const [hash, heading] of [
      ['#/beyond', 'Leadership'],
      ['#/games', /GAME/],
    ] as const) {
      await page.goto(`/${hash}`);
      await page.reload();
      await expect(page).toHaveURL(new RegExp(`${hash.replace('/', '\\/')}$`));
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    }
  });

  test('browser back and forward move between volumes', async ({ page }) => {
    await gotoPage(page);
    await page.getByRole('button', { name: 'Vol.2 Beyond' }).click();
    await expect(page).toHaveURL(/#\/beyond$/);
    await page.goBack();
    await expect(page.locator('#hero')).toBeVisible();
    await page.goForward();
    await expect(page.getByRole('heading', { name: 'Leadership' })).toBeVisible();
  });

  test('chapter menu jumps across volumes', async ({ page }) => {
    await gotoPage(page);
    await page.getByRole('button', { name: /Open chapter menu/ }).click();
    const menu = page.getByRole('dialog', { name: 'Chapters' });
    await expect(menu).toBeVisible();
    await menu.getByRole('button', { name: /Leadership/ }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#\/beyond$/);
    await expect(page.locator('#leadership')).toBeInViewport({ ratio: 0.1 });
  });

  test('chapter bar Next advances the counter', async ({ page }) => {
    await gotoPage(page);
    const counter = page.getByRole('button', { name: /Open chapter menu/ });
    await page.getByRole('button', { name: 'Next chapter' }).click();
    await expect(counter).toHaveAccessibleName(/chapter 2 of \d+: About/, { timeout: 5000 });
  });
});
