// tests/signupAndPurchase.spec.ts
//
// End-to-end test: Sign up → Browse → Add to cart → Checkout → Invoice
// Uses the Page-Object-Model (POM) pattern for maintainability.

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SignupLoginPage } from '../pages/SignupLoginPage';
import { AccountInfoPage } from '../pages/AccountInfoPage';
import { AccountCreatedPage } from '../pages/AccountCreatedPage';
import { DashboardPage } from '../pages/DashboardPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { createUserProfile, PAYMENT } from '../utils/testData';
import * as fs from 'fs';

// ── Fixtures / shared state ────────────────────────────────────────────────
// We generate ONE user profile per test run so the e-mail is unique.
const user = createUserProfile();

// Ensure the downloads folder exists
if (!fs.existsSync('./downloads')) {
  fs.mkdirSync('./downloads', { recursive: true });
}

// ── Test Suite ─────────────────────────────────────────────────────────────
test.describe('Automation Exercise – Full Sign-up & Purchase Flow', () => {
  // Page-object instances are declared here so they are accessible in every step.
  let homePage: HomePage;
  let signupLoginPage: SignupLoginPage;
  let accountInfoPage: AccountInfoPage;
  let accountCreatedPage: AccountCreatedPage;
  let dashboardPage: DashboardPage;
  let productPage: ProductPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    // Instantiate all page objects before each test
    homePage = new HomePage(page);
    signupLoginPage = new SignupLoginPage(page);
    accountInfoPage = new AccountInfoPage(page);
    accountCreatedPage = new AccountCreatedPage(page);
    dashboardPage = new DashboardPage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
  });

  // ── STEP 1 – Home page loads ──────────────────────────────────────────────
  test('Step 1 – Home page loads successfully', async ({ page }) => {
    await homePage.open();
    // Title should contain the brand name
    await expect(page).toHaveTitle(/Automation Exercise/i);
  });

  // ── MAIN FLOW ─────────────────────────────────────────────────────────────
  test('Complete sign-up → product → checkout flow', async ({ page }) => {

    // ── 1. Open home page ────────────────────────────────────────────────────
    await test.step('Navigate to home page', async () => {
      await homePage.open();
    });

    // ── 2. Go to Sign-up / Login page ────────────────────────────────────────
    await test.step('Navigate to Signup / Login', async () => {
      await homePage.goToSignupLogin();
      await signupLoginPage.verifyPageLoaded();
    });

    // ── 3. Fill the initial sign-up form (name + email) ──────────────────────
    await test.step('Fill initial sign-up form', async () => {
      console.log(`Registering with email: ${user.email}`);
      await signupLoginPage.fillSignupForm(
        `${user.firstName} ${user.lastName}`,
        user.email
      );
    });

    // ── 4. Fill full account information ─────────────────────────────────────
    await test.step('Fill account information form', async () => {
      await accountInfoPage.verifyPageLoaded();
      await accountInfoPage.fillAccountDetails(user);
    });

    // ── 5. Assert account created ─────────────────────────────────────────────
    await test.step('Verify account created', async () => {
      await accountCreatedPage.verifyAccountCreated();
    });

    // ── 6. Click Continue → dashboard ────────────────────────────────────────
    await test.step('Continue to dashboard', async () => {
      await accountCreatedPage.clickContinue();
    });

    // ── 7. Confirm the user is logged in ─────────────────────────────────────
    await test.step('Confirm logged-in state on dashboard', async () => {
      await dashboardPage.verifyLoggedIn(`${user.firstName} ${user.lastName}`);
    });

    // ── 8. View a product ────────────────────────────────────────────────────
    await test.step('Click "View Product" for the first listed product', async () => {
      await homePage.viewFirstProduct();
      await productPage.verifyProductLoaded();
    });

    // ── 9. Set quantity and add to cart ──────────────────────────────────────
    await test.step('Set quantity to 2 and add to cart', async () => {
      await productPage.setQuantity(2);
      await productPage.addToCartAndViewCart();
    });

    // ── 10. Assert product is in cart ─────────────────────────────────────────
    await test.step('Assert cart contains at least one item', async () => {
      await cartPage.verifyCartHasItems();
    });

    // ── 11. Proceed to checkout ───────────────────────────────────────────────
    await test.step('Proceed to checkout', async () => {
      await cartPage.proceedToCheckout();
    });

    // ── 12. Review order summary ──────────────────────────────────────────────
    await test.step('Review order summary', async () => {
      await checkoutPage.verifyOrderSummary();
    });

    // ── 13. Place order ───────────────────────────────────────────────────────
    await test.step('Place order', async () => {
      await checkoutPage.placeOrder();
    });

    // ── 14. Fill payment details ──────────────────────────────────────────────
    await test.step('Enter payment details and confirm', async () => {
      await checkoutPage.fillPaymentDetails(PAYMENT);
    });

    // ── 15. Verify congratulatory message ─────────────────────────────────────
    await test.step('Verify order success message', async () => {
      await checkoutPage.verifyOrderSuccess();
    });

    // ── 16. Download invoice ──────────────────────────────────────────────────
    await test.step('Download invoice', async () => {
      const filename = await checkoutPage.downloadInvoice();
      console.log(`Invoice downloaded: ${filename}`);
      expect(filename).toBeTruthy();
    });
  });
});
