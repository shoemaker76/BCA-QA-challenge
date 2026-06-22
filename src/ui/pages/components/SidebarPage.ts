import { type Locator, type Page } from '@playwright/test';

export class SidebarPage {
  readonly page: Page;
  readonly sideSection: Locator;
  readonly adminButton: Locator;
  readonly pimButton: Locator;
  readonly leaveButton: Locator;
  readonly timeButton: Locator;
  readonly recruitmentButton: Locator;
  readonly myInfoButton: Locator;
  readonly performanceButton: Locator;
  readonly dashboardButton: Locator;
  readonly directoryButton: Locator;
  readonly maintenanceButton: Locator;
  readonly claimButton: Locator;
  readonly buzzButton: Locator;
  readonly activeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sideSection = this.page.getByRole('navigation', { name: 'Sidepanel' });
    this.adminButton = this.sideSection.getByRole('link', { name: 'Admin' });
    this.pimButton = this.sideSection.getByRole('link', { name: 'PIM' });
    this.leaveButton = this.sideSection.getByRole('link', { name: 'Leave' });
    this.timeButton = this.sideSection.getByRole('link', { name: 'Time' });
    this.recruitmentButton = this.sideSection.getByRole('link', { name: 'Recruitment' });
    this.myInfoButton = this.sideSection.getByRole('link', { name: 'My Info' });
    this.performanceButton = this.sideSection.getByRole('link', { name: 'Performance' });
    this.dashboardButton = this.sideSection.getByRole('link', { name: 'Dashboard' });
    this.directoryButton = this.sideSection.getByRole('link', { name: 'Directory' });
    this.maintenanceButton = this.sideSection.getByRole('link', { name: 'Maintenance' });
    this.claimButton = this.sideSection.getByRole('link', { name: 'Claim' });
    this.buzzButton = this.sideSection.getByRole('link', { name: 'Buzz' });
    this.activeButton = this.sideSection.locator('a.oxd-main-menu-item.active');
  }
}
