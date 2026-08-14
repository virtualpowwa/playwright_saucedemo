import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { users } from '../../test-data/users';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('standard user can log in and lands on the inventory page', async ({ page }) => {
    await loginPage.login(users.standard.username, users.standard.password);

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.expectLoaded();
  });

  test('locked out user sees a locked-account error', async () => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await loginPage.expectErrorContaining('locked out');
  });

  test('invalid password is rejected', async () => {
    await loginPage.login(users.standard.username, 'wrong_password');
    await loginPage.expectErrorContaining('do not match');
  });

  test('empty credentials show a required-field error', async () => {
    await loginPage.loginButton.click();
    await loginPage.expectErrorContaining('Username is required');
  });
});
