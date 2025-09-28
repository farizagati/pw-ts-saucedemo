import { expect } from '@playwright/test';
import { test } from '../fixtures/auth.fixture';
import { InventoryActions } from '../../pages/Inventory/inventory.actions';
import { CartActions } from '../../pages/Cart/cart.actions';
import { CheckoutActions } from '../../pages/Checkout/checkout.actions';

test('Complete purchase flow', async ({ loggedInPage }) => {
    // Initialize page objects
    const inventoryActions = new InventoryActions(loggedInPage);
    const cartActions = new CartActions(loggedInPage);
    const checkoutActions = new CheckoutActions(loggedInPage);

    // Add item to cart
    await inventoryActions.addBackpackToCart();
    await loggedInPage.waitForLoadState('networkidle');

    // Go to cart and checkout
    await cartActions.goToCart();
    await loggedInPage.waitForLoadState('networkidle');
    await cartActions.proceedToCheckout();
    await loggedInPage.waitForLoadState('networkidle');

    // Complete checkout process
    await checkoutActions.fillInformation('John', 'Doe', '12345');
    await loggedInPage.waitForLoadState('networkidle');
    await checkoutActions.completePurchase();
    await loggedInPage.waitForLoadState('networkidle');

    // Verify order completion
    await checkoutActions.verifyOrderComplete();
});
