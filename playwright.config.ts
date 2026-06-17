import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

//Load .env variables
const __dirname = path.resolve();
dotenv.config({ path: path.resolve(__dirname, '.env') });

const uiBaseUrl = process.env.UI_BASE_URL;

export default defineConfig({
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'api',
      use: {
        baseURL: process.env.API_BASE_URL,
        extraHTTPHeaders: {
          'x-api-key': `${process.env.API_KEY}`,
        },
      },
      testDir: './src/api/tests',
    },

    {
      name: 'chromium',
      use: {
        baseURL: uiBaseUrl,
        ...devices['Desktop Chrome'],
        screenshot: 'only-on-failure',
      },
      testDir: './src/ui/tests',
    },

    {
      name: 'firefox',
      use: {
        baseURL: uiBaseUrl,
        ...devices['Desktop Firefox'],
        screenshot: 'only-on-failure',
      },
      testDir: './src/ui/tests',
    },

    {
      name: 'webkit',
      use: {
        baseURL: uiBaseUrl,
        ...devices['Desktop Safari'],
        screenshot: 'only-on-failure',
      },
      testDir: './src/ui/tests',
    },
  ],
});
