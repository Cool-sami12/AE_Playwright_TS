// pages/ProductPage.ts
import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // ── Locators ─────────────────────────────────────────────────────────────

  private get productName() {
    return this.page.locator('.product-information h2').first();
  }

  private get quantityInput() {
    return this.page.locator('#quantity');
  }

  private get addToCartButton() {
    return this.page.getByRole('button', { name: /add to cart/i });
  }

  private get viewCartLink() {
    return this.page.getByRole('link', { name: /view cart/i });
  }

  private get modalContinueShopping() {
    return this.page.getByRole('button', { name: /continue shopping/i });
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Confirm the product detail page has loaded */
  async verifyProductLoaded() {
    await expect(this.productName).toBeVisible();
  }

  /** Set a desired quantity (clears existing value first) */
  async setQuantity(qty: number) {
    await this.quantityInput.fill(String(qty));
  }

  /** Click "Add to Cart" and then navigate to the cart */
  async addToCartAndViewCart() {
    await this.addToCartButton.click();

    // A modal may appear — close it by clicking "View Cart"
    const modal = this.page.locator('.modal-footer');
    await modal.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});

    await this.viewCartLink.click();
  }
}
