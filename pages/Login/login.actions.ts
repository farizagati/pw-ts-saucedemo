import { Page, expect } from '@playwright/test';
import { LoginLocators } from './login.locators';

export class LoginActions {
    private locators: LoginLocators;

    constructor(private page: Page) {
        this.locators = new LoginLocators(page);
    }

    async goto() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async login(username: string, password: string) {
        await this.locators.usernameInput.click();
        await this.locators.usernameInput.fill(username);
        await this.locators.passwordInput.click();
        await this.locators.passwordInput.fill(password);
        await this.locators.loginButton.click();
    }

    async verifyLoginPage() {
        await expect(this.locators.swagLabsTitle).toBeVisible();
        await expect(this.locators.loginButton).toBeVisible();
    }
}
