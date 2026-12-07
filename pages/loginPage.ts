
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly loginButton: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.loginButton = page.getByRole('link', { name: 'Login' });
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.submitButton = page.getByRole('button', {
      name: 'Sign In',
      exact: true,
    });

    // Listen to browser console messages
    this.page.on('console', (msg) => {
      console.log(
        `[Browser Console] ${msg.type().toUpperCase()}: ${msg.text()}`
      );
    });

    // Listen to failed network responses
    this.page.on('response', (response) => {
      if (response.status() >= 400) {
        console.log(
          `[Network Error] ${response.status()} on ${response.url()}`
        );
      }
    });

    // Listen to uncaught JavaScript errors
    this.page.on('pageerror', (error) => {
      console.log(`[Page Uncaught Error]: ${error.message}`);
    });
  }

  async open(): Promise<void> {
    await this.page.goto(
      'https://optisource-qa.azurewebsites.net/home'
    );

    await this.page.getByRole('link', { name: 'Login' }).click();

    await this.page.waitForURL('**/auth/sign-in');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async verifyProductCatalogLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/admin\/products\/?$/, {
      timeout: 15000,
    });
  }
}
