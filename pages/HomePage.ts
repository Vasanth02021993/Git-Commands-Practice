import { Page, Locator } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly logoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.logoutButton = page.getByText('Logout', { exact: true });
    }

    async logout(): Promise<void> {
        await this.logoutButton.click();
    }
}