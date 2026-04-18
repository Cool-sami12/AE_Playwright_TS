// pages/BasePage.ts
import { Page } from '@playwright/test';

/**
 * BasePage provides shared helpers (navigation, dismiss-ad, etc.)
 * that every page object can inherit.
 */
export class BasePage {
  constructor(protected page: Page) {}

  /** Navigate to a path relative to baseURL */
  async goto(path = '/') {
    await this.page.goto("https://automationexercise.com");
  }

  /**
   * Automation-exercise renders Google/Adsterra ads inside iframes.
   * We close them if they are present, otherwise we just continue.
   */
  async dismissAdIfPresent() {
    try {
      const adClose = this.page.frameLocator('iframe').locator('#dismiss-button').first();
      if (await adClose.isVisible({ timeout: 3000 })) {
        await adClose.click();
      }
    } catch {
      // No ad visible — that's fine
    }
  }
}
