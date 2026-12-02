import { test, expect } from '@playwright/test';

// spec: test-plans/saucedemo-core-operations.plan.md
// seed: tests/seed.spec.ts

test.describe('Checkout and order completion', () => {
  test('Complete a purchase and verify order confirmation', async ({ page }) => {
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

    // 3. Enter first name Test, last name Customer, and ZIP/postal code 10001, then select Continue.
    await page.locator('[data-test="firstName"]').fill('Test');
    await page.locator('[data-test="lastName"]').fill('Customer');
    await page.locator('[data-test="postalCode"]').fill('10001');
    await page.locator('[data-test="continue"]').click();
    await expect(page.getByText('Checkout: Overview', { exact: true })).toBeVisible();
    await expect(page.locator('[data-test="item-4-title-link"]')).toBeVisible();

    const itemTotal = page.locator('[data-test="subtotal-label"]');
    const tax = page.locator('[data-test="tax-label"]');
    const total = page.locator('[data-test="total-label"]');
    await expect(itemTotal).toHaveText('Item total: $29.99');
    await expect(tax).toHaveText('Tax: $2.40');
    await expect(total).toHaveText('Total: $32.39');

    const parseCents = (label: string) => {
      const amount = label.match(/\$(\d+\.\d{2})/)?.[1];
      expect(amount).toBeDefined();
      return Math.round(Number(amount) * 100);
    };
    const itemTotalCents = parseCents(await itemTotal.innerText());
    const taxCents = parseCents(await tax.innerText());
    const totalCents = parseCents(await total.innerText());
    expect(totalCents).toBe(itemTotalCents + taxCents);

    // 4. Select Finish.
    await page.locator('[data-test="finish"]').click();
    await expect(page.getByText('Checkout: Complete!', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  });
});