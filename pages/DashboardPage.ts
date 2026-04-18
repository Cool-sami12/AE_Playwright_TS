// pages/DashboardPage.ts
import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // ── Locators ─────────────────────────────────────────────────────────────

  /** The "Logged in as <name>" nav item shown after successful login */
  private loggedInAs(name: string) {
    return this.page.getByText(`Logged in as ${name}`);
  }

  private get featuredItemsSection() {
    return this.page.locator('.features_items');
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Confirm the user is logged in and the dashboard has rendered */
  async verifyLoggedIn(userName: string) {
    await expect(this.loggedInAs(userName)).toBeVisible();
    await expect(this.featuredItemsSection).toBeVisible();
  }
}
