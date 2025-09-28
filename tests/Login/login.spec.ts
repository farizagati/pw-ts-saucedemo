import { test } from '@playwright/test';
import { LoginActions } from '../../pages/Login/login.actions';
import { HeaderActions } from '../../pages/Header/header.actions';

test('Login with valid credential', async ({ page }) => {
  const loginActions = new LoginActions(page);
  const headerActions = new HeaderActions(page);

  await loginActions.goto();
  await loginActions.login('standard_user', 'secret_sauce');
  await headerActions.verifyHeader();
  await headerActions.logout();
  await loginActions.verifyLoginPage();
});