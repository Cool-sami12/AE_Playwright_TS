# Automation Exercise – Playwright POM Test Suite

End-to-end tests for [automationexercise.com](https://automationexercise.com) using the **Page Object Model** pattern with **Playwright Test** (TypeScript).

---

## Project Structure

```
playwright-pom/
├── pages/                    # Page Object Model classes
│   ├── BasePage.ts           # Shared helpers (navigation, ad dismissal)
│   ├── HomePage.ts           # Home page actions & assertions
│   ├── SignupLoginPage.ts    # Sign-up / login page
│   ├── AccountInfoPage.ts    # Full account-information form
│   ├── AccountCreatedPage.ts # Account-created confirmation
│   ├── DashboardPage.ts      # Logged-in dashboard
│   ├── ProductPage.ts        # Product detail & add-to-cart
│   ├── CartPage.ts           # Shopping cart
│   └── CheckoutPage.ts       # Checkout & payment
├── tests/
│   └── signupAndPurchase.spec.ts  # Main e2e spec
├── utils/
│   └── testData.ts           # Data factories & constants
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

---

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browsers
npx playwright install chromium
```

---

## Running Tests

```bash
# Headless (CI-friendly)
npm test

# Headed (watch the browser)
npm run test:headed

# View HTML report after a run
npm run test:report
```

---

## Test Flow

| # | Step | Page Object |
|---|------|-------------|
| 1 | Navigate to home page | `HomePage` |
| 2 | Verify page loads | `HomePage` |
| 3 | Go to Sign-up / Login | `SignupLoginPage` |
| 4 | Fill name + email → Sign Up | `SignupLoginPage` |
| 5 | Fill full account details | `AccountInfoPage` |
| 6 | Verify "Account Created!" | `AccountCreatedPage` |
| 7 | Continue → dashboard | `AccountCreatedPage` |
| 8 | Confirm logged-in state | `DashboardPage` |
| 9 | View first product | `HomePage` → `ProductPage` |
| 10 | Set quantity → Add to cart | `ProductPage` |
| 11 | Assert cart has items | `CartPage` |
| 12 | Proceed to checkout | `CartPage` |
| 13 | Review order summary | `CheckoutPage` |
| 14 | Place order | `CheckoutPage` |
| 15 | Enter payment details | `CheckoutPage` |
| 16 | Assert congratulations message | `CheckoutPage` |
| 17 | Download invoice | `CheckoutPage` |

---

## Key Design Decisions

### Page Object Model
Each page is a class that encapsulates:
- **Locators** – private getters using `data-qa`, `getByRole`, `getByText`
- **Actions** – public async methods that interact with the page
- **Assertions** – `verifyXxx()` helpers using `expect`

### Test Data
- Email follows the `test+NN@yopmail.com` format with a random 2-digit suffix
- All constants live in `utils/testData.ts` — change test data in one place

### Resilience
- `data-qa` attributes are preferred over CSS selectors
- `getByRole` / `getByText` are used when `data-qa` is absent
- Hard waits (`page.waitForTimeout`) are avoided; Playwright auto-waits are used

### Failure Artifacts
Configured in `playwright.config.ts`:
- **Screenshot** – captured on failure
- **Video** – retained on failure
- **Trace** – retained on failure (view with `npx playwright show-trace`)
