// pages/AccountInfoPage.ts
import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { UserProfile } from '../utils/testData';

export class AccountInfoPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // ── Locators ─────────────────────────────────────────────────────────────

  private get enterAccountHeading() {
    return this.page.getByText('Enter Account Information');
  }

  private titleRadio(title: string) {
    return this.page.locator(`input[value="${title}"]`);
  }

  private get passwordInput() {
    return this.page.locator('[data-qa="password"]');
  }

  private get daySelect() {
    return this.page.locator('[data-qa="days"]');
  }

  private get monthSelect() {
    return this.page.locator('[data-qa="months"]');
  }

  private get yearSelect() {
    return this.page.locator('[data-qa="years"]');
  }

  private get firstNameInput() {
    return this.page.locator('[data-qa="first_name"]');
  }

  private get lastNameInput() {
    return this.page.locator('[data-qa="last_name"]');
  }

  private get companyInput() {
    return this.page.locator('[data-qa="company"]');
  }

  private get address1Input() {
    return this.page.locator('[data-qa="address"]');
  }

  private get address2Input() {
    return this.page.locator('[data-qa="address2"]');
  }

  private get countrySelect() {
    return this.page.locator('[data-qa="country"]');
  }

  private get stateInput() {
    return this.page.locator('[data-qa="state"]');
  }

  private get cityInput() {
    return this.page.locator('[data-qa="city"]');
  }

  private get zipcodeInput() {
    return this.page.locator('[data-qa="zipcode"]');
  }

  private get mobileInput() {
    return this.page.locator('[data-qa="mobile_number"]');
  }

  private get createAccountButton() {
    return this.page.locator('[data-qa="create-account"]');
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Assert we are on the account-information step */
  async verifyPageLoaded() {
    await expect(this.enterAccountHeading).toBeVisible();
  }

  /** Fill in every field on the account information form */
  async fillAccountDetails(user: UserProfile) {
    // Select title (Mr / Mrs)
    await this.titleRadio(user.title).check();

    // Password
    await this.passwordInput.fill(user.password);

    // Date of birth
    await this.daySelect.selectOption(user.dob.day);
    await this.monthSelect.selectOption(user.dob.month);
    await this.yearSelect.selectOption(user.dob.year);

    // Address details
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.companyInput.fill(user.company);
    await this.address1Input.fill(user.address1);
    await this.address2Input.fill(user.address2);

    // Country, state, city, zip, mobile
    await this.countrySelect.selectOption(user.country);
    await this.stateInput.fill(user.state);
    await this.cityInput.fill(user.city);
    await this.zipcodeInput.fill(user.zipcode);
    await this.mobileInput.fill(user.mobile);

    // Submit
    await this.createAccountButton.click();
  }
}
