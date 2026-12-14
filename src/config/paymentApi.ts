import { API_BASE_URL } from './api';

export const PAYMENT_ENDPOINTS = {
  createSession: `${API_BASE_URL}/subscriptions/create-payment-session`,
  validateIban: `${API_BASE_URL}/subscriptions/validate-iban`,
  submitPayment: `${API_BASE_URL}/subscriptions/submit-payment`,
  verifyPayment: `${API_BASE_URL}/subscriptions/verify-payment`,
  paymentStatus: (sessionToken: string) =>
    `${API_BASE_URL}/subscriptions/payment-status/${encodeURIComponent(sessionToken)}`,
} as const;
