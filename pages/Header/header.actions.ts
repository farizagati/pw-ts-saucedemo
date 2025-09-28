import { Page, expect } from '@playwright/test';
import { HeaderLocators } from './header.locators';

export class HeaderActions {
    private locators: HeaderLocators;

    constructor(private page: Page) {
        this.locators = new HeaderLocators(page);
    }

    async verifyHeader() {
        await expect(this.locators.title).toBeVisible();
        await expect(this.locators.primaryHeader).toContainText('Swag Labs');
    }

    async logout() {
        await this.locators.menuButton.click();
        await this.locators.logoutLink.click();
    }
}
