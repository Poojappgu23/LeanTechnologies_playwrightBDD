import { Page } from 'playwright';

export class LoginPage {
  constructor(private page: Page) {}

  async login(username: string, password: string) {
     await this.page.fill('input[data-test="username"]', username);
    await this.page.fill('input[data-test="password"]', password);
    await this.page.click('input[data-test="login-button"]');
  }

  
}