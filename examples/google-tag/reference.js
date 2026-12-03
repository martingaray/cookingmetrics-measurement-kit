import { sendAdsConversion } from '../../src/google-tag.js';

export function reportConfirmedOrder(gtag, destination, order) {
  sendAdsConversion(gtag, {
    send_to: destination,
    value: order.value,
    currency: order.currency,
    transaction_id: order.transactionId,
  });
}
