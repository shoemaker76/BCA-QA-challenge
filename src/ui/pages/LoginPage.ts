import { type Locator, type Page } from '@playwright/test';
import { PageUrls } from 'ui/enums/PageUrls';

export class LoginPage {
  readonly page: Page;
  readonly url: string;
  readonly logoImage: Locator;
  readonly usernameInput: Locator;
  readonly usernameRequiredMessage: Locator;
  readonly passwordInput: Locator;
  readonly passwordRequiredMessage: Locator;
  readonly loginButton: Locator;
  readonly invalidCredentialsAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.url = '/web/index.php/auth/login';
    this.logoImage = page.getByRole('img', { name: 'company-branding' });
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: ' Login ' });
    this.invalidCredentialsAlert = page.getByRole('alert');

    this.usernameRequiredMessage = page
      .locator('.oxd-input-group', { has: this.usernameInput })
      .locator('.oxd-input-field-error-message');

    this.passwordRequiredMessage = page
      .locator('.oxd-input-group', { has: this.passwordInput })
      .locator('.oxd-input-field-error-message');
  }

  async goto() {
    await this.page.goto(PageUrls.LoginPage);
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
