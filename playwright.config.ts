import { defineConfig, devices } from '@playwright/test';

// Tests run against the real production build (vite preview), in the locally
// installed Google Chrome — no separate browser download needed.
// Set PLAYWRIGHT_BASE_URL (e.g. https://sneha-juyal.pages.dev) to test the live site instead of a local build.
const live = process.env.PLAYWRIGHT_BASE_URL;

export default defineConfig({
  testDir: './tests',
  outputDir: './tests/.output',
  fullyParallel: true,
  retries: 0,
  reporter: [['list'], ['json', { outputFile: 'tests/.output/results.json' }]],
  use: {
    baseURL: live ?? 'http://localhost:4173',
    channel: 'chrome',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'desktop-chrome', use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: { width: 1366, height: 768 } } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'], channel: 'chrome' } },
  ],
  webServer: live
    ? undefined
    : {
        // VITE_GA_ID is blanked so local test runs never send hits to the real GA4 property.
        command:
          'VITE_GA_ID= VITE_WEB3FORMS_KEY=test-key VITE_BOOKING_URL=https://cal.com/example npm run build && npx vite preview --port 4173 --strictPort',
        url: 'http://localhost:4173',
        reuseExistingServer: false,
        timeout: 120_000,
      },
});
