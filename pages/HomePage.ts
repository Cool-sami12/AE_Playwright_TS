// pages/HomePage.ts
import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // ── Locators ─────────────────────────────────────────────────────────────

  private get logo() {
    return this.page.locator('img[alt="Website for automation practice"]');
  }

  private get signupLoginLink() {
    return this.page.getByRole('link', { name: /signup.*login/i });
  }

  private get viewProductButtons() {
    return this.page.getByRole('link', { name: /view product/i });
  }

  private get cartLink() {
    return this.page.getByRole('link', { name: /cart/i }).first();
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Open the home page and confirm it has loaded */
  async open() {
    await this.goto('/');
    await expect(this.logo).toBeVisible();
    await expect(this.page).toHaveTitle(/Automation Exercise/i);
  }

  /** Click the Signup / Login nav link */
  async goToSignupLogin() {
    await this.signupLoginLink.click();
  }

  /** Click the first "View Product" button on the home page */
  async viewFirstProduct() {
    await this.viewProductButtons.first().click();
  }

  /** Navigate to the shopping cart */
  async goToCart() {
    await this.cartLink.click();
  }
}
