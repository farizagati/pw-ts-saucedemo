import { Page, Locator } from '@playwright/test';

export class InventoryLocators {
    readonly backpackAddToCartButton: Locator;

    constructor(private page: Page) {
        this.backpackAddToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    }
}
