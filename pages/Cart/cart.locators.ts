import { Page, Locator } from '@playwright/test';

export class CartLocators {
    readonly cartButton: Locator;
    readonly checkoutButton: Locator;

    constructor(private page: Page) {
        this.cartButton = page.locator('[data-test="shopping_cart_container"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }
}
