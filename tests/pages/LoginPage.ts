import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly nextButton: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[name="emailMobile"]');
    this.nextButton = page.locator('button:has-text("Next")');
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByText('Login', { exact: true });
    this.errorMessage = page.locator('div.dsm-inputbox-error-msg');
  }

  async goto() {
    await this.page.goto('https://qa-portal.mewurk.com/login'); // QA portal login URL
  }

  async fillUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }
}