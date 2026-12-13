import { expect, type Page } from '@playwright/test';

// Skip the sound-choice intro and start every test from a clean slate.
export const skipIntro = async (page: Page) => {
  await page.addInitScript(() => {
    try {
      sessionStorage.setItem('sound', '0');
    } catch {
      /* ignore */
    }
  });
};

const ORIGIN = new URL(process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:4173').origin;

// Collects console errors, page errors and failed same-origin requests.
export const watchErrors = (page: Page) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => {
    if (r.url().startsWith(ORIGIN)) errors.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`);
  });
  page.on('response', (r) => {
    if (r.url().startsWith(ORIGIN) && r.status() >= 400) errors.push(`HTTP ${r.status()}: ${r.url()}`);
  });
  return errors;
};

export const gotoPage = async (page: Page, hash: '' | '#/beyond' | '#/games' = '') => {
  await page.goto(`/${hash}`);
  await expect(page.locator('main')).toBeVisible();
};

// Elements sticking out of the viewport sideways, ignoring anything inside a clipping container.
export const horizontalOverflow = (page: Page) =>
  page.evaluate(() => {
    const clipped = (el: Element) => {
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const s = getComputedStyle(p);
        if (s.overflowX !== 'visible' || s.position === 'fixed') return true;
      }
      return false;
    };
    return [...document.querySelectorAll('main *')]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.right > innerWidth + 2 || r.left < -2) && !clipped(el);
      })
      .slice(0, 5)
      .map((el) => `${el.tagName}.${String((el as HTMLElement).className).slice(0, 50)}`);
  });
