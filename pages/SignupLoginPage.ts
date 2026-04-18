// pages/SignupLoginPage.ts
import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class SignupLoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // ── Locators ─────────────────────────────────────────────────────────────

  private get newUserHeading() {
    return this.page.getByRole('heading', { name: 'New User Signup!' });
  }

  private get nameInput() {
    return this.page.locator('[data-qa="signup-name"]');
  }

  private get emailInput() {
    return this.page.locator('[data-qa="signup-email"]');
  }

  private get signupButton() {
    return this.page.locator('[data-qa="signup-button"]');
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Assert the Sign-up section is visible */
  async verifyPageLoaded() {
    await expect(this.newUserHeading).toBeVisible();
  }

  /** Fill name + email, then click Sign Up */
  async fillSignupForm(name: string, email: string) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.signupButton.click();
  }
}
