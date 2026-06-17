import { SidebarPage } from './components/SidebarPage';
import { Locator, type Page } from '@playwright/test';
import { HeaderPage } from './components/HeaderPage';
import { PageUrls } from 'ui/enums/PageUrls';

export class DashboardPage {
  readonly page: Page;
  readonly url: string;
  readonly header: HeaderPage;
  readonly sidebar: SidebarPage;
  readonly timeAtWorkWidget: Locator;
  readonly myActionsWidget: Locator;
  readonly quickLaunchWidget: Locator;
  readonly buzzLatestPostsWidget: Locator;
  readonly employeesOnLeaveTodayWidget: Locator;
  readonly employeeDistributionBySubUnitWidget: Locator;
  readonly employeeDistributionByLocationWidget: Locator;

  constructor(page: Page) {
    this.page = page;
    this.url = '/web/index.php/dashboard/index';
    this.header = new HeaderPage(page);
    this.sidebar = new SidebarPage(page);
    const widgets = page.locator('.orangehrm-dashboard-widget-name');
    this.timeAtWorkWidget = widgets.filter({ hasText: 'Time at Work' });
    this.myActionsWidget = widgets.filter({ hasText: 'My Actions' });
    this.quickLaunchWidget = widgets.filter({ hasText: 'Quick Launch' });
    this.buzzLatestPostsWidget = widgets.filter({ hasText: 'Buzz Latest Posts' });
    this.employeesOnLeaveTodayWidget = widgets.filter({ hasText: 'Employees on Leave Today' });
    this.employeeDistributionBySubUnitWidget = widgets.filter({
      hasText: 'Employee Distribution by Sub Unit',
    });
    this.employeeDistributionByLocationWidget = widgets.filter({
      hasText: 'Employee Distribution by Location',
    });
  }

  async goto() {
    await this.page.goto(PageUrls.DashboardPage);
  }
}
