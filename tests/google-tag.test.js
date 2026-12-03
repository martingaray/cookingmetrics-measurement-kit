import assert from 'node:assert/strict';
import test from 'node:test';

import { sendAdsConversion, setDefaultConsent, updateConsent } from '../src/google-tag.js';

// Synthetic destination for a mock function only.
const destination = 'AW-1/demo_label';

test('direct conversion passes only defined fields to the injected Google tag function', () => {
  const calls = [];
  const gtag = (...args) => calls.push(args);
  const conversion = { send_to: destination, value: 0, currency: 'ARS', transaction_id: 'DEMO-ORDER' };

  sendAdsConversion(gtag, conversion);
  sendAdsConversion(gtag, { send_to: destination });
  assert.deepEqual(calls, [
    ['event', 'conversion', conversion],
    ['event', 'conversion', { send_to: destination }],
  ]);
  assert.notEqual(calls[0][2], conversion);
});

test('direct conversion rejects missing or malformed destinations and unsupported fields', () => {
  const gtag = () => assert.fail('gtag should not receive invalid data');
  assert.throws(() => sendAdsConversion(null, { send_to: destination }), /initialized gtag/);
  assert.throws(() => sendAdsConversion(gtag, {}), /explicit AW destination/);
  assert.throws(() => sendAdsConversion(gtag, { send_to: 'G-DEMO/label' }), /send_to is invalid/);
  assert.throws(() => sendAdsConversion(gtag, { send_to: 'AW-1' }), /send_to is invalid/);
  assert.throws(() => sendAdsConversion(gtag, { send_to: destination, value: 5 }), /currency is required/);
  assert.throws(() => sendAdsConversion(gtag, { send_to: destination, user_data: {} }), /unsupported field/);
});

test('consent defaults are denied and updates contain only explicit decisions', () => {
  const calls = [];
  const gtag = (...args) => calls.push(args);

  setDefaultConsent(gtag);
  updateConsent(gtag, { analytics_storage: 'granted', ad_user_data: 'denied' });

  assert.deepEqual(calls, [
    ['consent', 'default', {
      ad_storage: 'denied',
      analytics_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    }],
    ['consent', 'update', { analytics_storage: 'granted', ad_user_data: 'denied' }],
  ]);
});

test('consent update rejects unknown, invalid or missing decisions without calling gtag', () => {
  const gtag = () => assert.fail('gtag should not receive invalid data');
  assert.throws(() => updateConsent(gtag, {}), /explicit consent decision/);
  assert.throws(() => updateConsent(gtag, { analytics_storage: true }), /analytics_storage is invalid/);
  assert.throws(() => updateConsent(gtag, {
    analytics_storage: 'granted',
    ad_storage: 'unset',
  }), /ad_storage is invalid/);
  assert.throws(() => updateConsent(gtag, { security_storage: 'granted' }), /unsupported field/);
});
