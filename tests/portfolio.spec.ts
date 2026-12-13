import { expect, test } from '@playwright/test';
import { buildMailto } from '../src/lib/mailto';
import { gotoPage, skipIntro } from './helpers';

test.beforeEach(async ({ page }) => skipIntro(page));

test('résumé download serves a real PDF', async ({ page, request }) => {
  await gotoPage(page);
  const href = await page.getByRole('link', { name: /Download résumé/ }).first().getAttribute('href');
  expect(href).toBe('/Sneha_Juyal_Resume.pdf');
  const res = await request.get(href!);
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('application/pdf');
  expect((await res.body()).subarray(0, 4).toString()).toBe('%PDF');
});

test('every internal link and asset on both content pages resolves', async ({ page, request }) => {
  const urls = new Set<string>();
  for (const hash of ['', '#/beyond'] as const) {
    await gotoPage(page, hash);
    const found = await page.$$eval('a[href], img[src]', (els) =>
      els.map((e) => (e as HTMLAnchorElement).getAttribute('href') ?? (e as HTMLImageElement).getAttribute('src') ?? '')
    );
    found.filter((u) => u.startsWith('/') && !u.startsWith('//')).forEach((u) => urls.add(u));
  }
  expect(urls.size).toBeGreaterThan(10);
  for (const u of urls) {
    const res = await request.get(u);
    expect.soft(res.status(), u).toBe(200);
  }
});

test('external links open safely in a new tab', async ({ page }) => {
  await gotoPage(page);
  const unsafe = await page.$$eval('a[target="_blank"]', (els) =>
    els.filter((a) => !(a.getAttribute('rel') ?? '').includes('noopener')).map((a) => a.getAttribute('href'))
  );
  expect(unsafe).toEqual([]);
  const linkedin = await page.locator('a[href*="linkedin.com"]').first().getAttribute('href');
  expect(linkedin).toBe('https://www.linkedin.com/in/sneha-juyal');
});

test('every project GitHub link points at a public repo', async ({ page, request }) => {
  test.skip(test.info().project.name !== 'desktop-chrome', 'network check runs once');
  await gotoPage(page);
  // Some repo links live in the lazy-loaded dashboards section; wait until they have rendered.
  const links = page.locator('a[href^="https://github.com/SNEHAJUYAL/"]');
  await page.locator('#dashboards').scrollIntoViewIfNeeded();
  await expect.poll(async () => new Set(await links.evaluateAll((els) => els.map((a) => (a as HTMLAnchorElement).href))).size, { timeout: 15_000 }).toBeGreaterThanOrEqual(5);
  const repos = new Set(
    (await page.$$eval('a[href^="https://github.com/SNEHAJUYAL"]', (els) => els.map((a) => (a as HTMLAnchorElement).href))).map((h) =>
      h.replace(/\/$/, '')
    )
  );
  expect(repos.size).toBeGreaterThanOrEqual(5);
  for (const repo of repos) {
    // GitHub occasionally rate-limits bursts; poll briefly instead of failing on one 429.
    await expect
      .poll(async () => (await request.get(repo, { maxRedirects: 3 })).status(), { message: repo, timeout: 20_000, intervals: [1000, 3000, 5000] })
      .toBe(200);
  }
});

test.describe('contact form', () => {
  const fill = async (page: import('@playwright/test').Page) => {
    const form = page.locator('#contact form');
    await form.scrollIntoViewIfNeeded();
    await form.getByLabel('My name is').fill('Priya');
    await form.getByLabel('Reply to me at').fill('priya@example.com');
    await form.getByLabel('I work at').fill('Acme');
    await form.getByLabel('and I wanted to say').fill('We would like to interview you for an analyst role.');
    return form;
  };

  test('requires name, a valid email and a message', async ({ page }) => {
    test.skip(!!process.env.PLAYWRIGHT_BASE_URL, 'local build only');
    await gotoPage(page);
    const form = page.locator('#contact form');
    await form.scrollIntoViewIfNeeded();
    await form.getByRole('button', { name: /Send message/ }).click();
    expect(await form.evaluate((f: HTMLFormElement) => f.checkValidity())).toBe(false);
    await form.getByLabel('My name is').fill('Priya');
    await form.getByLabel('Reply to me at').fill('not-an-email');
    await form.getByLabel('and I wanted to say').fill('Hi');
    expect(await form.getByLabel('Reply to me at').evaluate((i: HTMLInputElement) => i.validity.typeMismatch)).toBe(true);
    expect(await form.getByLabel('and I wanted to say').evaluate((t: HTMLTextAreaElement) => t.validity.tooShort)).toBe(true);
  });

  test('sends directly to the inbox (Web3Forms) and shows a confirmation', async ({ page }) => {
    test.skip(!!process.env.PLAYWRIGHT_BASE_URL, 'never send real messages from tests');
    let payload: Record<string, unknown> = {};
    await page.route('https://api.web3forms.com/submit', async (route) => {
      payload = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: true, message: 'Email sent successfully!' }) });
    });
    await gotoPage(page);
    const form = await fill(page);
    await form.getByRole('button', { name: /Send message/ }).click();
    await expect(page.getByRole('heading', { name: 'Message sent!' })).toBeVisible();
    await expect(page.getByText('priya@example.com')).toBeVisible();
    expect(payload).toMatchObject({ access_key: 'test-key', name: 'Priya', email: 'priya@example.com', replyto: 'priya@example.com', company: 'Acme', botcheck: false });
    expect(String(payload.subject)).toBe('Portfolio: message from Priya (Acme)');
  });

  test('shows an error with an email fallback if sending fails', async ({ page }) => {
    test.skip(!!process.env.PLAYWRIGHT_BASE_URL, 'local build only');
    await page.route('https://api.web3forms.com/submit', (route) => route.fulfill({ status: 500, contentType: 'application/json', body: '{"success":false}' }));
    await gotoPage(page);
    const form = await fill(page);
    await form.getByRole('button', { name: /Send message/ }).click();
    const alert = page.getByRole('alert');
    await expect(alert).toContainText('Couldn’t send just now');
    await expect(alert.getByRole('link', { name: 'email me directly' })).toHaveAttribute('href', /^mailto:snehajuyal20@gmail\.com/);
    await expect(form.getByLabel('My name is')).toHaveValue('Priya'); // nothing lost
  });

  test('booking buttons open the booking page in a new tab', async ({ page }) => {
    test.skip(!!process.env.PLAYWRIGHT_BASE_URL, 'local build uses a placeholder booking link');
    await gotoPage(page);
    for (const link of [page.locator('#hero').getByRole('link', { name: /Book a call/ }), page.locator('#contact').getByRole('link', { name: /Book a 20-min call/ })]) {
      await expect(link).toHaveAttribute('href', 'https://cal.com/example');
      await expect(link).toHaveAttribute('target', '_blank');
    }
  });

  test('mailto link encodes user input (no header injection)', () => {
    const url = buildMailto('a@b.com', { name: 'Eve\r\nBcc: x@y.com', company: 'A&B', message: 'line1\nline2&cc=evil' });
    expect(url.startsWith('mailto:a@b.com?subject=')).toBe(true);
    expect(url).not.toMatch(/[\r\n]/);
    expect(url.split('&').length).toBe(2); // only subject & body parameters
    const body = decodeURIComponent(url.split('&body=')[1]);
    expect(body).toBe('line1\nline2&cc=evil');
  });

  test('copy-email button copies the address', async ({ page, context, browserName }) => {
    test.skip(browserName !== 'chromium', 'clipboard permissions are Chromium-only');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await gotoPage(page);
    const btn = page.getByRole('button', { name: /snehajuyal20@gmail.com/ });
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('snehajuyal20@gmail.com');
  });
});

test('fraud dashboard slider updates the cost tiles; retail tab renders', async ({ page }) => {
  await gotoPage(page);
  // The dashboards chunk is lazy-loaded: its placeholder is swapped for the real section,
  // so wait for the real slider before scrolling (scrolling the placeholder can detach mid-action).
  const slider = page.locator('#dashboards input[type="range"]');
  await expect(slider).toBeAttached({ timeout: 20_000 });
  await slider.scrollIntoViewIfNeeded();
  await slider.fill('9'); // threshold 0.55 — the cheapest point
  await expect(page.getByText('$284,525').first()).toBeVisible();
  await expect(page.getByText('lowest of all thresholds')).toBeVisible();
  await page.getByRole('tab', { name: /Retail customer intelligence/ }).click();
  await expect(page.getByText('£16.65M')).toBeVisible();
  await expect(page.locator('#dashboards svg.recharts-surface').first()).toBeVisible();
});

test('live dashboards load from the site', async ({ request }) => {
  for (const u of ['/dashboards/healthcare/console.html', '/dashboards/healthcare/blueprint.html', '/dashboards/aqi/index.html']) {
    const res = await request.get(u);
    expect(res.status(), u).toBe(200);
    const html = await res.text();
    expect(html.toLowerCase()).toContain('<!doctype html>');
    expect(html).toContain('name="viewport"');
  }
});

test('certificates slider: next, thumbnail and full-size view', async ({ page }) => {
  await gotoPage(page);
  const section = page.locator('#certifications');
  await section.scrollIntoViewIfNeeded();
  const counter = section.getByText(/CERT_\d+\.JPG/);
  await section.getByRole('button', { name: 'Pause slideshow' }).click();
  const before = await counter.textContent();
  await section.getByRole('button', { name: 'Next certificate' }).click();
  await expect(counter).not.toHaveText(before!);
  await section.getByRole('tab').nth(2).click();
  await expect(counter).toContainText('CERT_03');
  await section.getByRole('button', { name: 'View full size' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
});

test('catch-the-fraud game scores a hit', async ({ page }) => {
  await gotoPage(page);
  await page.locator('#play').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: /PRESS START/ }).click();
  const fraud = page.getByRole('button', { name: 'Fraud transaction' }).first();
  await fraud.waitFor({ timeout: 10_000 });
  await fraud.dispatchEvent('pointerdown');
  await expect(page.getByText(/SCORE 0[1-9]0/)).toBeVisible();
});

test('photo galaxy opens and closes a photo', async ({ page }) => {
  await gotoPage(page, '#/beyond');
  await page.locator('#life-movie').scrollIntoViewIfNeeded();
  // Desktop shows the orbit (hover pauses it); phones show a swipe strip. Click whichever is visible.
  const photo = page.getByRole('button', { name: /Open photo: IEEE Day 2026/ }).locator('visible=true').first();
  if (test.info().project.name === 'desktop-chrome') {
    await page.locator('#life-movie canvas').hover(); // hovering the orbit pauses it, like a real visitor
    await photo.dispatchEvent('click'); // cards can overlap in the orbit; trigger the card's own handler
  } else {
    await photo.click();
  }
  const dialog = page.getByRole('dialog', { name: /IEEE Day 2026/ });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('img')).toHaveJSProperty('complete', true);
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(dialog).toBeHidden();
});

test('Pingu can be tucked away and brought back (remembered)', async ({ page }) => {
  await gotoPage(page);
  await page.getByRole('button', { name: 'Tuck Pingu away' }).click({ force: true });
  const back = page.getByRole('button', { name: 'Bring Pingu the penguin back' });
  await expect(back).toBeVisible();
  await page.reload();
  await expect(back).toBeVisible();
  await back.click();
  await expect(page.getByRole('button', { name: /Pingu the penguin\. Rub to pet/ })).toBeVisible();
});

test('analytics stays off without a GA ID (no third-party requests)', async ({ page }) => {
  test.skip(!!process.env.PLAYWRIGHT_BASE_URL, 'the live site has analytics switched on');
  const external: string[] = [];
  page.on('request', (r) => {
    if (/googletagmanager|google-analytics/.test(r.url())) external.push(r.url());
  });
  await gotoPage(page);
  await page.getByRole('link', { name: /Download résumé/ }).first().evaluate((a) => a.addEventListener('click', (e) => e.preventDefault(), { once: true }));
  await page.getByRole('link', { name: /Download résumé/ }).first().click();
  expect(external).toEqual([]);
  expect(await page.evaluate(() => 'gtag' in window)).toBe(false);
});

test('song plays, keeps playing across volumes, and can be paused from the mini player', async ({ page }) => {
  await gotoPage(page, '#/beyond');
  const section = page.locator('#song');
  await section.scrollIntoViewIfNeeded();
  await expect(section.getByRole('heading', { level: 2, name: 'Beyond the Numbers' })).toBeVisible();
  const res = await page.request.get('/audio/beyond-the-numbers.mp3');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('audio/mpeg');
  await section.getByRole('button', { name: 'Play Beyond the Numbers' }).click();
  await expect(section.getByRole('button', { name: 'Pause Beyond the Numbers' })).toBeVisible();
  // Time advances (real playback, not just a UI toggle).
  await expect.poll(async () => section.getByLabel('Song position').inputValue(), { timeout: 10_000 }).not.toBe('0');
  // Switch volume: the floating mini player keeps it going and can pause it.
  await page.locator('header').getByRole('button', { name: 'Vol.1 Work' }).click();
  const mini = page.locator('.fixed').getByRole('button', { name: 'Pause Beyond the Numbers' });
  await expect(mini).toBeVisible();
  await mini.click();
  await expect(page.locator('.fixed').getByRole('button', { name: 'Play Beyond the Numbers' })).toBeVisible();
});
