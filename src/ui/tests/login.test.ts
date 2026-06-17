import { DashboardPage } from 'ui/pages/DashboardPage';
import { test, expect } from '@playwright/test';
import { LoginPage } from 'ui/pages/LoginPage';
import { PageUrls } from 'ui/enums/PageUrls';

test.describe('Login', () => {
  const username = process.env.UI_USERNAME as string;
  const password = process.env.UI_PASSWORD as string;

  test('should login successfully with valid credentials', async ({ page, baseURL }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await test.step('navigate to the login page', async () => {
      await loginPage.goto();

      //wait for the page to be loaded
      await loginPage.page.waitForLoadState('load');
      await expect(loginPage.logoImage).toBeVisible();
    });

    await test.step('login with valid credentials', async () => {
      await loginPage.login(username, password);
    });

    await test.step('check if redirected to dashboard page and user is logged in', async () => {
      await expect(loginPage.page).toHaveURL(baseURL!.concat(PageUrls.DashboardPage));
      await expect(dashboardPage.header.pageTitle).toHaveText('Dashboard');

      // check if user was logged in by checking user area
      await expect(dashboardPage.header.profilePicture).toBeVisible();

      const userFullname = process.env.UI_FULLNAME as string;
      await expect(dashboardPage.header.userNameText).toHaveText(userFullname);
    });
  });

  test('should not be able to login with invalid credentials', async ({ page, baseURL }) => {
    const loginPage = new LoginPage(page);

    await test.step('navigate to the login page', async () => {
      await loginPage.goto();

      //wait for the page to be loaded
      await loginPage.page.waitForLoadState('load');
      await expect(loginPage.logoImage).toBeVisible();
    });

    await test.step('login with invalid credentials', async () => {
      await loginPage.login(username, 'password');
    });

    await test.step('check if stays on login page and alert is shown', async () => {
      await expect(loginPage.page).toHaveURL(baseURL!.concat(loginPage.url));
      await expect(loginPage.invalidCredentialsAlert).toBeVisible();
      await expect(loginPage.invalidCredentialsAlert).toHaveText('Invalid credentials');
    });
  });

  test('should not be able to login without credentials', async ({ page, baseURL }) => {
    const loginPage = new LoginPage(page);

    await test.step('navigate to the login page', async () => {
      await loginPage.goto();

      //wait for the page to be loaded
      await loginPage.page.waitForLoadState('load');
      await expect(loginPage.logoImage).toBeVisible();
    });

    await test.step('login with invalid credentials', async () => {
      await loginPage.login('', '');
    });

    await test.step('check if stays on login page and alert is shown', async () => {
      await expect(loginPage.page).toHaveURL(baseURL!.concat(loginPage.url));

      await expect(loginPage.usernameRequiredMessage).toBeVisible();
      // check if input has error class that makes it highlighted in red
      await expect(loginPage.usernameInput).toContainClass('oxd-input--error');
      await expect(loginPage.passwordRequiredMessage).toBeVisible();
      await expect(loginPage.passwordInput).toContainClass('oxd-input--error');
    });
  });

  test('should login and logout successfully with valid credentials', async ({ page, baseURL }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await test.step('navigate to the login page', async () => {
      await loginPage.goto();

      //wait for the page to be loaded
      await loginPage.page.waitForLoadState('load');
      await expect(loginPage.logoImage).toBeVisible();
    });

    await test.step('login with valid credentials', async () => {
      await loginPage.login(username, password);
    });

    await test.step('check if redirected to dashboard page and user is logged in', async () => {
      await expect(loginPage.page).toHaveURL(baseURL!.concat(PageUrls.DashboardPage));
      await expect(dashboardPage.header.pageTitle).toHaveText('Dashboard');
    });

    await test.step('logout and check if redirected to the login page', async () => {
      dashboardPage.header.logout();

      // check if redirected to the login page
      await expect(loginPage.page).toHaveURL(baseURL!.concat(loginPage.url));
      await expect(loginPage.logoImage).toBeVisible();
    });
  });
});
