import { LoginPage } from 'ui/pages/LoginPage';
import { PageUrls } from 'ui/enums/PageUrls';
import { expect } from '@playwright/test';

export async function login(loginPage: LoginPage, username: string, password: string) {
  await loginPage.goto();

  await loginPage.login(username, password);

  await expect(loginPage.page).toHaveURL(PageUrls.DashboardPage, { timeout: 15000 });
}
