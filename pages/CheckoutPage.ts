// pages/CheckoutPage.ts
import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // ── Locators ─────────────────────────────────────────────────────────────

  private get orderSummarySection() {
    return this.page.locator('#cart_info');
  }

  private get commentBox() {
    return this.page.locator('textarea[name="message"]');
  }

  private get placeOrderButton() {
    return this.page.getByRole('link', { name: /place order/i });
  }

  // Payment form
  private get nameOnCardInput() {
    return this.page.locator('[data-qa="name-on-card"]');
  }

  private get cardNumberInput() {
    return this.page.locator('[data-qa="card-number"]');
  }

  private get cvcInput() {
    return this.page.locator('[data-qa="cvc"]');
  }

  private get expiryMonthInput() {
    return this.page.locator('[data-qa="expiry-month"]');
  }

  private get expiryYearInput() {
    return this.page.locator('[data-qa="expiry-year"]');
  }

  private get confirmOrderButton() {
    return this.page.locator('[data-qa="pay-button"]');
  }

  private get orderSuccessMessage() {
    return this.page.getByText(/congratulations/i);
  }

  private get downloadInvoiceButton() {
    return this.page.getByRole('link', { name: /download invoice/i });
  }

  private get continueButton() {
    return this.page.locator('[data-qa="continue-button"]');
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Verify the order summary section is rendered */
  async verifyOrderSummary() {
    await expect(this.orderSummarySection).toBeVisible();
  }

  /** Optionally add a comment and click "Place Order" */
  async placeOrder(comment = 'Automated test order') {
    await this.commentBox.fill(comment);
    await this.placeOrderButton.click();
  }

  /** Fill payment card details */
  async fillPaymentDetails(payment: {
    nameOnCard: string;
    cardNumber: string;
    cvc: string;
    expiryMonth: string;
    expiryYear: string;
  }) {
    await this.nameOnCardInput.fill(payment.nameOnCard);
    await this.cardNumberInput.fill(payment.cardNumber);
    await this.cvcInput.fill(payment.cvc);
    await this.expiryMonthInput.fill(payment.expiryMonth);
    await this.expiryYearInput.fill(payment.expiryYear);
    await this.confirmOrderButton.click();
  }

  /** Assert the success / congratulations message */
  async verifyOrderSuccess() {
    await expect(this.orderSuccessMessage).toBeVisible();
  }

  /** Download the invoice and return the suggested filename (if any) */
  async downloadInvoice(): Promise<string> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.downloadInvoiceButton.click(),
    ]);

    const suggestedName = download.suggestedFilename();
    await download.saveAs(`./downloads/${suggestedName}`);
    return suggestedName;
  }

  async clickContinue() {
    await this.continueButton.click();
  }
}
