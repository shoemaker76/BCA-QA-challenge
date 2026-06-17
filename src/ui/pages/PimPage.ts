import { SidebarPage } from './components/SidebarPage';
import { Locator, type Page } from '@playwright/test';
import { HeaderPage } from './components/HeaderPage';
import { PageUrls } from 'ui/enums/PageUrls';

export class PimPage {
  readonly page: Page;
  readonly url: string;
  readonly header: HeaderPage;
  readonly sidebar: SidebarPage;
  readonly searchSection: Locator;
  readonly searchEmployeeNameInput: Locator;
  readonly searchButton: Locator;
  readonly employeeListTable: Locator;
  readonly employeeListRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.url = '/web/index.php/dashboard/index';
    this.header = new HeaderPage(page);
    this.sidebar = new SidebarPage(page);
    this.searchSection = page.locator('.oxd-table-filter');
    this.searchEmployeeNameInput = this.searchSection
      .getByRole('textbox', { name: 'Type for hints...' })
      .first();
    this.searchButton = this.searchSection.getByRole('button', { name: 'Search' });
    this.employeeListTable = page.getByRole('table');
    this.employeeListRows = this.employeeListTable.locator('[role="row"]');
  }

  async goto() {
    await this.page.goto(PageUrls.PimPage);
  }

  async searchByName(name: string) {
    await this.searchEmployeeNameInput.clear();
    await this.searchEmployeeNameInput.fill(name);

    await this.getEmployeeOnFirstRow().waitFor({ state: 'visible' });
    await this.searchButton.click();
  }

  getEmployeeOnFirstRow(): Locator {
    return this.employeeListRows.nth(1);
  }

  async getFirstEmployeeNames(): Promise<string> {
    const firstAndMidName = await this.getEmployeeOnFirstRow()
      .locator('div.oxd-table-cell')
      .nth(2)
      .textContent();
    const lastName = await this.getEmployeeOnFirstRow()
      .locator('div.oxd-table-cell')
      .nth(3)
      .textContent();
    return `${firstAndMidName} ${lastName}`;
  }
}
