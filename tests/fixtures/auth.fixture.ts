import { test as base } from '@playwright/test';
import { LoginActions } from '../../pages/Login/login.actions';
import { Page } from '@playwright/test';

// Extend the test fixture with logged-in state
export const test = base.extend<{
    loggedInPage: Page;
}>({
    loggedInPage: async ({ page }, use) => {
        const loginActions = new LoginActions(page);
        
        // Login flow
        await loginActions.goto();
        await page.waitForLoadState('networkidle');
        await loginActions.login('standard_user', 'secret_sauce');
        await page.waitForLoadState('networkidle');

        // Pass the authenticated page to the test
        await use(page);
    }
});
