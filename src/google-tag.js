import { amount, copyFields, currency, requireCurrencyForValue, transactionId } from './validation.js';

const deniedByDefault = {
  ad_storage: 'denied',
  analytics_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
};

const isConsentDecision = (value) => value === 'denied' || value === 'granted';
const consentFields = {
  ad_storage: isConsentDecision,
  analytics_storage: isConsentDecision,
  ad_user_data: isConsentDecision,
  ad_personalization: isConsentDecision,
};

const conversionFields = {
  send_to: (value) => typeof value === 'string' && /^AW-[1-9]\d*\/[A-Za-z0-9_-]+$/.test(value),
  value: amount,
  currency,
  transaction_id: transactionId,
};

function requireGoogleTag(gtag) {
  if (typeof gtag !== 'function') {
    throw new TypeError('Provide an initialized gtag function');
  }
}

export function setDefaultConsent(gtag) {
  requireGoogleTag(gtag);
  gtag('consent', 'default', { ...deniedByDefault });
}

export function updateConsent(gtag, decisions) {
  requireGoogleTag(gtag);
  const validated = copyFields(decisions, consentFields, 'consent');
  if (Object.keys(validated).length === 0) {
    throw new TypeError('Provide at least one explicit consent decision');
  }
  gtag('consent', 'update', validated);
}

export function sendAdsConversion(gtag, details) {
  requireGoogleTag(gtag);
  const conversion = copyFields(details, conversionFields, 'conversion');
  if (conversion.send_to === undefined) {
    throw new TypeError('conversion requires an explicit AW destination and conversion label');
  }
  requireCurrencyForValue(conversion);
  gtag('event', 'conversion', conversion);
}
