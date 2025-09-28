import { Page } from '@playwright/test';
import { CartLocators } from './cart.locators';

export class CartActions {
    private locators: CartLocators;

    constructor(private page: Page) {
        this.locators = new CartLocators(page);
    }

    async goToCart() {
        await this.locators.cartButton.click();
    }

    async proceedToCheckout() {
        await this.locators.checkoutButton.click();
    }
}
