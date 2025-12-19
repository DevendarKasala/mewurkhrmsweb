import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export class LoginActions {
  private loginPage: LoginPage;

  constructor(page: Page) {
    this.loginPage = new LoginPage(page);
  }

  async navigateToLoginPage() {
    await this.loginPage.goto();
  }

  async performLogin(username: string, password: string) {
    await this.loginPage.fillUsername(username);
    await this.loginPage.nextButton.click();
    await this.loginPage.fillPassword(password);
    await this.loginPage.clickLogin();
  }

  async loginWithValidCredentials(username: string, password: string) {
    await this.navigateToLoginPage();
    await this.performLogin(username, password);
  }

  async getLoginErrorMessage() {
    return await this.loginPage.getErrorMessage();
  }
}