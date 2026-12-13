import { expect, test } from '@playwright/test';
import { gotoPage, skipIntro } from './helpers';

test.beforeEach(async ({ page }) => {
  await skipIntro(page);
  await gotoPage(page, '#/games');
});

test('Data Crush: a valid swap scores and uses exactly one move', async ({ page }) => {
  const board = page.getByRole('group', { name: 'Match-3 board' });
  await expect(board.getByRole('button')).toHaveCount(64);
  // Find a swap that makes a line of 3 by reading the tiles' icons.
  const swap = await board.evaluate((b) => {
    const g = [...b.querySelectorAll('button')].map((x) => x.textContent);
    const N = 8;
    const has = (a: (string | null)[]) => {
      for (let r = 0; r < N; r++)
        for (let c = 0; c < N; c++) {
          const i = r * N + c;
          if (c <= N - 3 && a[i] === a[i + 1] && a[i] === a[i + 2]) return true;
          if (r <= N - 3 && a[i] === a[i + N] && a[i] === a[i + 2 * N]) return true;
        }
      return false;
    };
    for (let i = 0; i < 64; i++)
      for (const j of [i + 1, i + N]) {
        if (j >= 64 || (j === i + 1 && i % N === N - 1)) continue;
        const a = g.slice();
        [a[i], a[j]] = [a[j], a[i]];
        if (has(a)) return [i, j];
      }
    return null;
  });
  expect(swap).not.toBeNull();
  const tiles = board.getByRole('button');
  await tiles.nth(swap![0]).click();
  await tiles.nth(swap![1]).click();
  await expect(page.getByLabel('Moves left: 24')).toBeVisible();
  await expect(page.getByLabel(/^Score: [1-9]\d*$/)).toBeVisible();
});

test('Data Crush: an invalid swap is undone and costs no move', async ({ page }) => {
  const board = page.getByRole('group', { name: 'Match-3 board' });
  const swap = await board.evaluate((b) => {
    const g = [...b.querySelectorAll('button')].map((x) => x.textContent);
    const N = 8;
    const has = (a: (string | null)[]) => {
      for (let r = 0; r < N; r++)
        for (let c = 0; c < N; c++) {
          const i = r * N + c;
          if (c <= N - 3 && a[i] === a[i + 1] && a[i] === a[i + 2]) return true;
          if (r <= N - 3 && a[i] === a[i + N] && a[i] === a[i + 2 * N]) return true;
        }
      return false;
    };
    for (let i = 0; i < 63; i++) {
      if (i % N === N - 1) continue;
      const a = g.slice();
      [a[i], a[i + 1]] = [a[i + 1], a[i]];
      if (!has(a) && g[i] !== g[i + 1]) return i;
    }
    return null;
  });
  expect(swap).not.toBeNull();
  const tiles = board.getByRole('button');
  await tiles.nth(swap!).click();
  await tiles.nth(swap! + 1).click();
  await page.waitForTimeout(700); // swap + bounce-back animation
  await expect(page.getByLabel('Moves left: 25')).toBeVisible();
  await expect(page.getByLabel('Score: 0')).toBeVisible();
});

test('2048: arrow keys move tiles', async ({ page }) => {
  await page.getByRole('tab', { name: '2048' }).click();
  const board = page.getByRole('group', { name: '2048 board' });
  const read = () => board.locator(':scope > div').allTextContents();
  const before = await read();
  expect(before.filter(Boolean).length).toBe(2);
  for (const key of ['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown']) await page.keyboard.press(key);
  const after = await read();
  expect(after).not.toEqual(before);
  expect(after.filter(Boolean).length).toBeGreaterThanOrEqual(2);
});

test('Memory match: two flips count as one move', async ({ page }) => {
  await page.getByRole('tab', { name: 'Memory match' }).click();
  const cards = page.getByRole('button', { name: 'Hidden card' });
  await expect(cards).toHaveCount(16);
  await cards.nth(0).click();
  await page.getByRole('button', { name: 'Hidden card' }).nth(0).click();
  await expect(page.getByLabel('Moves: 1')).toBeVisible();
});

test('Keyboard sprint: typing the shown word scores it', async ({ page }) => {
  await page.getByRole('tab', { name: 'Keyboard sprint' }).click();
  const input = page.getByLabel(/Type the highlighted word/);
  const word = (await page.locator('p.font-typewriter span.text-cream').first().textContent())!.trim();
  await input.pressSequentially(`${word} `);
  await expect(page.getByLabel('Accuracy: 100%')).toBeVisible();
  await expect(page.getByLabel(/Time left: (2\d|30)s/)).toBeVisible();
});

