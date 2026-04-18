// utils/testData.ts
// Centralised test-data factory & helpers

/** Generate a unique e-mail in the format  test+NN@yopmail.com */
export function generateEmail(): string {
  const suffix = Math.floor(10 + Math.random() * 90); // 2-digit random number
  return `test+${suffix}@yopmail.com`;
}

export interface UserProfile {
  title: 'Mr' | 'Mrs';
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  dob: { day: string; month: string; year: string };
  company: string;
  address1: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobile: string;
}

/** A reusable test-user object. E-mail is generated fresh per call. */
export function createUserProfile(): UserProfile {
  return {
    title: 'Mr',
    firstName: 'John',
    lastName: 'Doe',
    email: generateEmail(),
    password: 'SecurePass@123',
    dob: { day: '15', month: '6', year: '1990' },
    company: 'Playwright Corp',
    address1: '123 Test Street',
    address2: 'Suite 456',
    country: 'United States',
    state: 'California',
    city: 'Los Angeles',
    zipcode: '90001',
    mobile: '5551234567',
  };
}

/** Card details used at checkout */
export const PAYMENT = {
  nameOnCard: 'John Doe',
  cardNumber: '4111111111111111',
  cvc: '123',
  expiryMonth: '12',
  expiryYear: '2027',
};
