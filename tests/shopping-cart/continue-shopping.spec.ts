import { test, expect } from '@playwright/test';

// spec: test-plans/saucedemo-core-operations.plan.md
// seed: tests/seed.spec.ts

test.describe('Shopping cart and product selection', () => {
  test('Continue shopping without losing cart contents', async ({ page }) => {
    // 1. Open https://www.saucedemo.com/ and sign in with username standard_user and password secret_sauce.
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();

    // 2. Add Sauce Labs Backpack to the cart and open the cart.
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();

    // 3. Select Continue Shopping.
    await page.locator('[data-test="continue-shopping"]').click();
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
  });
});