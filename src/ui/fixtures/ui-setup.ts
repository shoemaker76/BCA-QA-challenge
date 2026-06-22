import { test as base, expect } from '@playwright/test';
import { LoginPage } from 'ui/pages/LoginPage';
import { login } from 'utils/login-helper';
import * as fs from 'fs';

const AUTH_FILE = 'playwright/.auth/auth.json';
const AUTH_COOKIE_NAME = 'orangehrm';

export const test = base.extend({
  context: async ({ browser }, use) => {
    let storageState: any = undefined;

    if (fs.existsSync(AUTH_FILE)) {
      try {
        const stateFileContent = fs.readFileSync(AUTH_FILE, 'utf-8');
        const state = JSON.parse(stateFileContent);

        const hasAuthCookie = state.cookies?.some(
          (cookie: any) => cookie.name === AUTH_COOKIE_NAME,
        );

        if (hasAuthCookie) {
          storageState = AUTH_FILE;
        }
      } catch (error) {
        console.log('Error reading auth file, proceeding to fresh login:', error);
      }
    }

    const context = await browser.newContext({ storageState });

    if (!storageState) {
      console.log('Auth cookie not found or expired. Performing login flow...');
      const page = await context.newPage();

      if (!process.env.UI_USERNAME || !process.env.UI_PASSWORD) {
        throw new Error('Username or Password not defined in the environment variables.');
      }

      const loginPage = new LoginPage(page);
      await login(loginPage, process.env.UI_USERNAME, process.env.UI_PASSWORD);

      await context.storageState({ path: AUTH_FILE });
      await page.close();
    }

    await use(context);
  },
});

export { expect };
