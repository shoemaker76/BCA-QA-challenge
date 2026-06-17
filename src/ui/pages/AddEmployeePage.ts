import { SidebarPage } from './components/SidebarPage';
import { Locator, type Page } from '@playwright/test';
import { HeaderPage } from './components/HeaderPage';
import { PageUrls } from 'ui/enums/PageUrls';

export class AddEmployeePage {
  readonly page: Page;
  readonly header: HeaderPage;
  readonly sidebar: SidebarPage;
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly saveButton: Locator;
  readonly successToastMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderPage(page);
    this.sidebar = new SidebarPage(page);
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.middleNameInput = page.getByRole('textbox', { name: 'Middle Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.successToastMessage = page.getByText('Successfully Saved', { exact: true });
  }

  async goto() {
    await this.page.goto(PageUrls.AddEmployeePage);
  }

  async addEmployee(firstName: string, middleName: string, lastName: string) {
    await this.firstNameInput.clear();
    await this.firstNameInput.fill(firstName);
    await this.middleNameInput.clear();
    await this.middleNameInput.fill(middleName);
    await this.lastNameInput.clear();
    await this.lastNameInput.fill(lastName);
    await this.saveButton.click();
  }
}
