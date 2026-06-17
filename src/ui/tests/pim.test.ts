import { EmployeeDetailsPage } from 'ui/pages/EmployeeDetailsPage';
import { AddEmployeePage } from 'ui/pages/AddEmployeePage';
import { test, expect } from '@playwright/test';
import { LoginPage } from 'ui/pages/LoginPage';
import { PageUrls } from 'ui/enums/PageUrls';
import { login } from 'utils/login-helper';
import { PimPage } from 'ui/pages/PimPage';

test.describe('PIM page', () => {
  test.beforeEach(async ({ page }) => {
    const username = process.env.UI_USERNAME as string;
    const password = process.env.UI_PASSWORD as string;

    const loginPage = new LoginPage(page);
    await login(loginPage, username, password);
  });

  test('should be able to navigate to the dashboard', async ({ page }) => {
    const pimPage = new PimPage(page);

    await test.step('navigate to the pim page', async () => {
      await pimPage.goto();

      //wait for the page to be loaded
      await pimPage.page.waitForLoadState('load');
      await expect(pimPage.page).toHaveURL(PageUrls.PimPage);
    });

    await test.step('check if employee filters and employee list are visible', async () => {
      await expect(pimPage.searchSection).toBeVisible();
      await expect(pimPage.employeeListTable).toBeVisible();
    });
  });

  test('should be able to add a new employee', async ({ page }) => {
    const addEmployeePage = new AddEmployeePage(page);
    const testUser = {
      firstName: 'test',
      middleName: 'mid',
      lastName: 'user',
    };

    await test.step('navigate to the pim page', async () => {
      await addEmployeePage.goto();

      // wait for the page to be loaded
      await addEmployeePage.page.waitForLoadState('load');
      await expect(addEmployeePage.page).toHaveURL(PageUrls.AddEmployeePage);
    });

    await test.step('create new employee and check if successful', async () => {
      await addEmployeePage.addEmployee(testUser.firstName, testUser.middleName, testUser.lastName);
      await expect(addEmployeePage.successToastMessage).toBeVisible();

      // check if employee details page is loaded
      const urlRegex = new RegExp(`${PageUrls.EmployeeDetailsPage}\\d+`);
      await expect(addEmployeePage.page).toHaveURL(urlRegex);

      // check if employee details are correct
      const employeeDetailsPage = new EmployeeDetailsPage(page);

      //Wait for the name values to be filled
      await expect(employeeDetailsPage.firstNameInput).not.toHaveValue('', { timeout: 5000 });
      const firstName = await employeeDetailsPage.firstNameInput.inputValue();
      expect(firstName).toEqual(testUser.firstName);

      await expect(employeeDetailsPage.middleNameInput).not.toHaveValue('', { timeout: 5000 });
      const middleName = await employeeDetailsPage.middleNameInput.inputValue();
      expect(middleName).toEqual(testUser.middleName);

      await expect(employeeDetailsPage.lastNameInput).not.toHaveValue('', { timeout: 5000 });
      const lastName = await employeeDetailsPage.lastNameInput.inputValue();
      expect(lastName).toEqual(testUser.lastName);
    });
  });

  test('should be able to search for an employee by name', async ({ page }) => {
    const pimPage = new PimPage(page);
    const addEmployeePage = new AddEmployeePage(page);
    const testUser = {
      firstName: 'test',
      middleName: 'mid',
      lastName: 'user',
    };

    // Precondition: create user so that we can search for it
    await test.step('create user to be searched for', async () => {
      await addEmployeePage.goto();
      await expect(addEmployeePage.page).toHaveURL(PageUrls.AddEmployeePage);

      await addEmployeePage.addEmployee(testUser.firstName, testUser.middleName, testUser.lastName);
      await expect(addEmployeePage.successToastMessage).toBeVisible();
    });

    await test.step('navigate to the pim page', async () => {
      await pimPage.goto();

      //wait for the page to be loaded
      await pimPage.page.waitForLoadState('load');
      await expect(pimPage.page).toHaveURL(PageUrls.PimPage);
    });

    await test.step('search by employee name and check if is visible', async () => {
      await pimPage.searchByName('test mid user');

      expect(await pimPage.getFirstEmployeeNames()).toEqual(Object.values(testUser).join(' '));
    });
  });
});
