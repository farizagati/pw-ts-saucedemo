import { Page } from '@playwright/test';
import { InventoryLocators } from './inventory.locators';

export class InventoryActions {
    private locators: InventoryLocators;

    constructor(private page: Page) {
        this.locators = new InventoryLocators(page);
    }

    async addBackpackToCart() {
        await this.locators.backpackAddToCartButton.click();
    }
}
