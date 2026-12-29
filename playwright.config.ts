import { defineConfig, devices } from '@playwright/test';

// The tests read the built site, with its security policy: run "npm run build" first. A preview already open is used as it is.
// BROWSER_CHANNEL=chrome (or msedge) uses the browser of the computer instead of the one Playwright downloads.
const channel = process.env.BROWSER_CHANNEL || undefined;
// A server has no graphics card: the threads are drawn by the processor.
const launchOptions = process.env.CI ? { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] } : {};

export default defineConfig({
  testDir: 'tests/e2e',
  workers: 2,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: { baseURL: 'http://127.0.0.1:4321', trace: 'retain-on-failure' },
  webServer: { command: 'npm run preview -- --host 127.0.0.1 --port 4321', url: 'http://127.0.0.1:4321/', reuseExistingServer: !process.env.CI },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel, launchOptions, viewport: { width: 1440, height: 900 } } },
    { name: 'phone', use: { ...devices['Pixel 7'], channel, launchOptions } },
  ],
});
