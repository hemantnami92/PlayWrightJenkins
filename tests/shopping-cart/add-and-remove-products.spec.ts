import { test, expect } from '@playwright/test';

// spec: test-plans/saucedemo-core-operations.plan.md
// seed: tests/seed.spec.ts

test.describe('Shopping cart and product selection', () => {
  test('Add products, review cart, and remove items', async ({ page }) => {
    // 1. Open https://www.saucedemo.com/ and sign in with username standard_user and password secret_sauce.
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

    // 2. Add Sauce Labs Backpack and Sauce Labs Bike Light to the cart.
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await expect(page.getByRole('button', { name: 'Cart, 2 items' })).toBeVisible();

    // 3. Open the cart.
    await page.locator('[data-test="shopping-cart-link"]').click();
    const cartList = page.locator('[data-test="cart-list"]');
    await expect(page.getByText('Your Cart', { exact: true })).toBeVisible();
    await expect(cartList).toContainText('Sauce Labs Backpack');
    await expect(cartList).toContainText('Sauce Labs Bike Light');
    await expect(page.locator('.cart_quantity')).toHaveText(['1', '1']);

    // 4. Remove Sauce Labs Backpack from the cart.
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    await expect(cartList).not.toContainText('Sauce Labs Backpack');
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();

    // 5. Select Continue Shopping, then reopen the cart.
    await page.locator('[data-test="continue-shopping"]').click();
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('[data-test="cart-list"]')).toContainText('Sauce Labs Bike Light');

    // 6. Remove Sauce Labs Bike Light.
    await page.locator('[data-test="remove-sauce-labs-bike-light"]').click();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
    await expect(page.locator('[data-test="cart-list"] .cart_item')).toHaveCount(0);
  });
});