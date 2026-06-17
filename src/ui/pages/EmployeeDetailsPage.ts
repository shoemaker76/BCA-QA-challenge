import { SidebarPage } from './components/SidebarPage';
import { Locator, type Page } from '@playwright/test';
import { HeaderPage } from './components/HeaderPage';
import { PageUrls } from 'ui/enums/PageUrls';

export class EmployeeDetailsPage {
  readonly page: Page;
  readonly header: HeaderPage;
  readonly sidebar: SidebarPage;
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderPage(page);
    this.sidebar = new SidebarPage(page);
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.middleNameInput = page.getByRole('textbox', { name: 'Middle Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
  }
}
