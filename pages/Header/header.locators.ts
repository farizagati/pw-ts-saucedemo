import { Page, Locator } from '@playwright/test';

export class HeaderLocators {
    readonly menuButton: Locator;
    readonly logoutLink: Locator;
    readonly title: Locator;
    readonly primaryHeader: Locator;

    constructor(private page: Page) {
        this.menuButton = page.getByRole('button', { name: 'Open Menu' });
        this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
        this.title = page.locator('[data-test="title"]');
        this.primaryHeader = page.locator('[data-test="primary-header"]');
    }
}
