import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { users } from '../../test-data/users';

test.describe('Cart', () => {
  let inventoryPage: InventoryPage;

  // Logging in is a precondition for every test in this file, not the behavior under test -
  // it belongs in beforeEach so each test body reads as just the cart behavior itself.
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);

    inventoryPage = new InventoryPage(page);
    await inventoryPage.expectLoaded();
  });

  test('adding a single item updates the cart badge to 1', async () => {
    await inventoryPage.addToCartByName('Sauce Labs Backpack');
    await inventoryPage.expectCartCount(1);
  });

  test('adding multiple items accumulates the badge count and cart contents', async () => {
    await inventoryPage.addToCartByName('Sauce Labs Backpack');
    await inventoryPage.addToCartByName('Sauce Labs Bike Light');
    await inventoryPage.expectCartCount(2);

    await inventoryPage.goToCart();
    const cartPage = new CartPage(inventoryPage.page);
    await cartPage.expectItemCount(2);
    await cartPage.expectContainsItem('Sauce Labs Backpack');
    await cartPage.expectContainsItem('Sauce Labs Bike Light');
  });

  test('removing an item clears the badge', async () => {
    await inventoryPage.addToCartByName('Sauce Labs Backpack');
    await inventoryPage.expectCartCount(1);

    await inventoryPage.removeFromCartByName('Sauce Labs Backpack');
    await inventoryPage.expectCartCount(0);
  });
});
