import { type Locator, type Page } from '@playwright/test';

export class HeaderPage {
  readonly page: Page;
  readonly header: Locator;
  readonly pageTitle: Locator;
  readonly userAreaDiv: Locator;
  readonly profilePicture: Locator;
  readonly userNameText: Locator;
  readonly userDropdownButton: Locator;
  readonly userDropdownMenu: Locator;
  readonly aboutButton: Locator;
  readonly supportButton: Locator;
  readonly changePasswordButton: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.locator('header');
    this.pageTitle = this.header.getByRole('heading');
    this.userAreaDiv = this.header.locator('.oxd-topbar-header-userarea');
    this.profilePicture = this.header.getByRole('img');
    this.userNameText = this.header.locator('p.oxd-userdropdown-name');
    this.userDropdownButton = this.header.locator('i.oxd-userdropdown-icon');
    this.userDropdownMenu = this.header.getByRole('menu');
    this.aboutButton = this.header.getByRole('menuitem', { name: 'About' });
    this.supportButton = this.header.getByRole('menuitem', { name: 'Support' });
    this.changePasswordButton = this.header.getByRole('menuitem', { name: 'Change Password' });
    this.logoutButton = this.header.getByRole('menuitem', { name: 'Logout' });
  }

  async logout() {
    this.userDropdownButton.click();
    this.logoutButton.click();
  }
}
