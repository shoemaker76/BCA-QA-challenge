import { DashboardPage } from 'ui/pages/DashboardPage';
import { test, expect } from '@playwright/test';
import { LoginPage } from 'ui/pages/LoginPage';
import { PageUrls } from 'ui/enums/PageUrls';
import { login } from 'utils/login-helper';

test.describe('Dashboard page', () => {
  test.beforeEach(async ({ page }) => {
    const username = process.env.UI_USERNAME as string;
    const password = process.env.UI_PASSWORD as string;

    const loginPage = new LoginPage(page);
    await login(loginPage, username, password);
  });

  test('should be able to navigate to the dashboard', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);

    await test.step('navigate to the dashboard page', async () => {
      await dashboardPage.goto();

      //wait for the page to be loaded
      await dashboardPage.page.waitForLoadState('load');
    });

    await test.step('check if dashboard elements are visible', async () => {
      await expect(dashboardPage.timeAtWorkWidget).toBeVisible();
      await expect(dashboardPage.myActionsWidget).toBeVisible();
      await expect(dashboardPage.quickLaunchWidget).toBeVisible();
      await expect(dashboardPage.buzzLatestPostsWidget).toBeVisible();
      await expect(dashboardPage.employeesOnLeaveTodayWidget).toBeVisible();
      await expect(dashboardPage.employeeDistributionBySubUnitWidget).toBeVisible();
      await expect(dashboardPage.employeeDistributionByLocationWidget).toBeVisible();

      await expect(dashboardPage.sidebar.sideSection).toBeVisible();

      await expect(dashboardPage.page).toHaveScreenshot();
    });
  });

  test('should be able to navigate to other pages by clicking the sidepanel buttons', async ({
    page,
    baseURL,
  }) => {
    test.setTimeout(90000);
    const dashboardPage = new DashboardPage(page);

    await test.step('navigate to the dashboard page', async () => {
      await dashboardPage.goto();

      //wait for the page to be loaded
      await dashboardPage.page.waitForLoadState('load');
      await expect(dashboardPage.page).toHaveURL(baseURL!.concat(PageUrls.DashboardPage));
    });

    await test.step('click Admin and check if Admin page is loaded', async () => {
      await dashboardPage.sidebar.adminButton.click();

      // check if Admin page is loaded
      await expect(dashboardPage.page).toHaveURL(PageUrls.AdminPage);
    });

    await test.step('click PIM and check if PIM page is loaded', async () => {
      await dashboardPage.sidebar.pimButton.click();

      // check if PIM page is loaded
      await expect(dashboardPage.page).toHaveURL(PageUrls.PimPage);
    });

    await test.step('click Leave and check if Leave page is loaded', async () => {
      await dashboardPage.sidebar.leaveButton.click();

      // check if Leave page is loaded
      await expect(dashboardPage.page).toHaveURL(PageUrls.LeavePage);
    });

    await test.step('click Time and check if Time page is loaded', async () => {
      await dashboardPage.sidebar.timeButton.click();

      // check if Time page is loaded
      await expect(dashboardPage.page).toHaveURL(PageUrls.TimePage);
    });

    await test.step('click Recruitment and check if Recruitment page is loaded', async () => {
      await dashboardPage.sidebar.recruitmentButton.click();

      // check if Recruitment page is loaded
      await expect(dashboardPage.page).toHaveURL(PageUrls.RecruitmentPage);
    });

    await test.step('click My Info and check if My Info page is loaded', async () => {
      await dashboardPage.sidebar.myInfoButton.click();

      // check if My Info page is loaded
      const urlRegex = new RegExp(`${PageUrls.MyInfoPage}\\d+`);
      await expect(dashboardPage.page).toHaveURL(urlRegex);
    });

    await test.step('click Performance and check if Performance page is loaded', async () => {
      await dashboardPage.sidebar.performanceButton.click();

      // check if Performance page is loaded
      await expect(dashboardPage.page).toHaveURL(PageUrls.PerformancePage);
    });

    await test.step('click Dashboard and check if Dashboard page is loaded', async () => {
      await dashboardPage.sidebar.dashboardButton.click();

      // check if Dashboard page is loaded
      await expect(dashboardPage.page).toHaveURL(PageUrls.DashboardPage);
    });

    await test.step('click Directory and check if Directory page is loaded', async () => {
      await dashboardPage.sidebar.directoryButton.click();

      // check if Directory page is loaded
      await expect(dashboardPage.page).toHaveURL(PageUrls.DirectoryPage);
    });

    await test.step('click Maintenance and check if Maintenance page is loaded', async () => {
      await dashboardPage.sidebar.maintenanceButton.click();

      // check if Maintenance page is loaded
      await expect(dashboardPage.page).toHaveURL(PageUrls.MaintenancePage);
    });

    await test.step('click Claim and check if Claim page is loaded', async () => {
      await dashboardPage.sidebar.claimButton.click();

      // check if Claim page is loaded
      await expect(dashboardPage.page).toHaveURL(PageUrls.ClaimPage);
    });

    await test.step('click Buzz and check if Buzz page is loaded', async () => {
      await dashboardPage.sidebar.buzzButton.click();

      // check if Buzz page is loaded
      await expect(dashboardPage.page).toHaveURL(PageUrls.BuzzPage);
    });
  });
});
