// pages/CartPage.ts
import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // ── Locators ─────────────────────────────────────────────────────────────

  private get cartItems() {
    return this.page.locator('tbody tr');
  }

  private get proceedToCheckoutButton() {
    return this.page.getByText('Proceed To Checkout');
  }

  private get checkoutModal() {
    return this.page.locator('.modal-content');
  }

  /** "Register / Login" link inside the checkout modal */
  private get registerLoginLink() {
    return this.page.getByRole('link', { name: /register.*login/i });
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Assert at least one product row is in the cart */
  async verifyCartHasItems() {
    await expect(this.cartItems.first()).toBeVisible();
    const count = await this.cartItems.count();
    expect(count).toBeGreaterThan(0);
  }

  /** Click "Proceed To Checkout" */
  async proceedToCheckout() {
    await this.proceedToCheckoutButton.click();
  }
}
