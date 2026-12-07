
import { Page, Locator } from '@playwright/test';

export class Task3Page {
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

        this.page.on('console', (msg) => {
            console.log(`[Browser Console] ${msg.type()}: ${msg.text()}`);
        });

        this.page.on('response', (response) => {
            if (response.status() >= 400) {
                console.log(`[Network Error] ${response.status()} on ${response.url()}`);
            }
        });

        this.page.on('pageerror', (error) => {
            console.log(`[Page Error]: ${error.message}`);
        });
    }

    async open(): Promise<void> {
        await this.page.goto('https://optisource-qa.azurewebsites.net/home');

        await this.loginButton.click();

        await this.page.waitForURL('**/auth/sign-in');
    }

    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);

        await this.submitButton.click();
    }
}
