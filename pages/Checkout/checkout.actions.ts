import { Page, expect } from '@playwright/test';
import { CheckoutLocators } from './checkout.locators';

export class CheckoutActions {
    private locators: CheckoutLocators;

    constructor(private page: Page) {
        this.locators = new CheckoutLocators(page);
    }

    async fillInformation(firstName: string, lastName: string, postalCode: string) {
        await this.locators.firstNameInput.fill(firstName);
        await this.locators.lastNameInput.fill(lastName);
        await this.locators.postalCodeInput.fill(postalCode);
        await this.locators.continueButton.click();
    }

    async completePurchase() {
        await this.locators.finishButton.click();
    }

    async verifyOrderComplete() {
        await expect(this.locators.thankYouHeader).toBeVisible();
        await expect(this.locators.completeText).toBeVisible();
    }
}
