import { test, expect } from '@playwright/test';

// spec: test-plans/saucedemo-core-operations.plan.md
// seed: tests/seed.spec.ts

test.describe('Checkout and order completion', () => {
  test('Reject checkout when last name is missing', async ({ page }) => {
    // 1. Open https://www.saucedemo.com/ and sign in with username standard_user and password secret_sauce.
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

    // 2. Add Sauce Labs Backpack to the cart, open the cart, and select Checkout.
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await expect(page.getByText('Checkout: Your Information', { exact: true })).toBeVisible();

    // 3. Enter first name Test and ZIP/postal code 10001, leave last name blank, and select Continue.
    await page.locator('[data-test="firstName"]').fill('Test');
    await page.locator('[data-test="postalCode"]').fill('10001');
    await page.locator('[data-test="continue"]').click();
    await expect(page.getByText('Checkout: Your Information', { exact: true })).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Last Name is required');
  });
});