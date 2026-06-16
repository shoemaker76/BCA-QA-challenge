import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

//Load .env variables
const __dirname = path.resolve();
dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: 'html',
  use: {
    trace: 'on-first-retry'
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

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
  ],
});
