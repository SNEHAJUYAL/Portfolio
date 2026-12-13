import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { gotoPage, horizontalOverflow, skipIntro } from './helpers';

const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const pages = [
  ['work', ''],
  ['beyond', '#/beyond'],
  ['games', '#/games'],
] as const;

test.describe('responsive layout', () => {
  // Playwright needs a destructured (here empty) fixtures argument.
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, info) => test.skip(info.project.name !== 'desktop-chrome', 'viewport sweep runs once'));
  test.beforeEach(async ({ page }) => skipIntro(page));

  for (const w of widths) {
    test(`no sideways overflow at ${w}px`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: w < 768 ? 800 : 900 });
      for (const [name, hash] of pages) {
        await gotoPage(page, hash);
        // Scroll through the page so lazy sections mount and reveal.
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += innerHeight) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 40));
          }
        });
        expect(await horizontalOverflow(page), `${name} @ ${w}px`).toEqual([]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${name} scrollWidth`).toBe(true);
      }
    });
  }

  test('nav and chapter-bar touch targets are at least 40px on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await gotoPage(page);
    const small = await page.$$eval('header button, header a, [aria-label*="chapter"]', (els) =>
      els
        .map((e) => ({ name: e.getAttribute('aria-label') ?? e.textContent?.trim(), r: e.getBoundingClientRect() }))
        .filter(({ r }) => r.width > 0 && (r.height < 40 || r.width < 40))
        .map(({ name, r }) => `${name} ${Math.round(r.width)}x${Math.round(r.height)}`)
    );
    expect(small).toEqual([]);
  });
});

test.describe('accessibility (axe-core, WCAG 2.1 A/AA)', () => {
  // Playwright needs a destructured (here empty) fixtures argument.
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, info) => test.skip(info.project.name !== 'desktop-chrome', 'axe runs once'));
  test.beforeEach(async ({ page }) => {
    await skipIntro(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  for (const [name, hash] of pages) {
    test(`${name} page has no serious or critical violations`, async ({ page }) => {
      await gotoPage(page, hash);
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += innerHeight) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo(0, 0);
      });
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      const bad = results.violations
        .filter((v) => v.impact === 'serious' || v.impact === 'critical')
        .map((v) => `${v.id} (${v.impact}) ×${v.nodes.length}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
      test.info().annotations.push({ type: 'axe', description: JSON.stringify(results.violations.map((v) => [v.id, v.impact, v.nodes.length])) });
      expect(bad).toEqual([]);
    });
  }

  test('keyboard: Tab reaches the résumé link with a visible focus ring', async ({ page }) => {
    await gotoPage(page);
    let found = false;
    for (let i = 0; i < 25 && !found; i++) {
      await page.keyboard.press('Tab');
      found = await page.evaluate(() => (document.activeElement?.textContent ?? '').includes('résumé') || (document.activeElement?.getAttribute('aria-label') ?? '').includes('résumé'));
    }
    expect(found).toBe(true);
    const outline = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
    expect(outline).not.toBe('none');
  });

  test('reduced motion: reveal content is visible without animation', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await gotoPage(page);
    const opacity = await page.locator('#skills .reveal').first().evaluate((e) => getComputedStyle(e).opacity);
    expect(Number(opacity)).toBe(1);
  });
});
