import { defineConfig, devices } from '@playwright/test';

const WEB_URL = process.env.WEB_URL ?? 'https://practicesoftwaretesting.com';
export const API_URL = process.env.API_URL ?? 'https://api.practicesoftwaretesting.com';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  // The shop is a shared public demo, so keep the load on it small.
  workers: 2,
  forbidOnly: !!process.env.CI,
  // The demo's hosting is uneven: on 19 December 2026 the same home page took from 2 s to
  // over 60 s to load. Hence the wide timeouts and one retry, which the report marks "flaky".
  timeout: 90_000,
  expect: { timeout: 15_000 },
  retries: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    navigationTimeout: 60_000,
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'api', testDir: './tests/api', use: { baseURL: API_URL } },
    { name: 'desktop', testDir: './tests/ui', use: { ...devices['Desktop Chrome'], baseURL: WEB_URL } },
    { name: 'mobile', testDir: './tests/ui', use: { ...devices['Pixel 7'], baseURL: WEB_URL } },
    { name: 'a11y', testDir: './tests/a11y', use: { ...devices['Desktop Chrome'], baseURL: WEB_URL } },
  ],
});
