// pages/AccountCreatedPage.ts
import { Page, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage';

export class AccountCreatedPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // ── Locators ─────────────────────────────────────────────────────────────

  private get successHeading() {
    return this.page.getByText('Account Created!');
  }

  private get continueButton() {
    return this.page.locator('[data-qa="continue-button"]');
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Assert the congratulatory account-created message is shown */
  async verifyAccountCreated() {
    await expect(this.successHeading).toBeVisible();
  }

  /** Click "Continue" to proceed to the dashboard */
  async clickContinue() {
    await this.continueButton.click();
  }
}
