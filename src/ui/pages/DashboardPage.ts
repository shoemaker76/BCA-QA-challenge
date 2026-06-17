import { HeaderPage } from './components/HeaderPage';
import { type Page } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly url: string;
  readonly header: HeaderPage;

  constructor(page: Page) {
    this.page = page;
    this.url = '/web/index.php/dashboard/index';
    this.header = new HeaderPage(page);
  }

  async goto() {
    await this.page.goto(this.url);
  }
}
