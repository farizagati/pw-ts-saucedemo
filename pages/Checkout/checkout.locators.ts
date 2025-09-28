import { Page, Locator } from '@playwright/test';

export class CheckoutLocators {
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly finishButton: Locator;
    readonly thankYouHeader: Locator;
    readonly completeText: Locator;

    constructor(private page: Page) {
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.thankYouHeader = page.getByRole('heading', { name: 'Thank you for your order!' });
        this.completeText = page.getByText('Your order has been dispatched');
    }
}
