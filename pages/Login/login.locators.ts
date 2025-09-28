import { Page, Locator } from '@playwright/test';

export class LoginLocators {
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly swagLabsTitle: Locator;

    constructor(private page: Page) {
        this.usernameInput = page.locator('[data-test="username"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.swagLabsTitle = page.getByText('Swag Labs');
    }
}
