# GA4 ecommerce fixtures

[Repository guide](../../README.md) · [All examples](../README.md) · [Emitter source](../../src/data-layer.js)

The [fixtures](fixtures.js) model promotion impressions and selection, product list impressions and selection, product detail, wishlist, cart updates, cart view, checkout, shipping information, payment information, purchase and a partial refund. Each fixture is independent and uses synthetic values.

Use the application outcome as the trigger. For instance, queue an add-to-cart event after the cart update succeeds.

    import { createDataLayerEmitter } from './src/data-layer.js';

    const emit = createDataLayerEmitter(window);

    function trackConfirmedAddToCart({ sku, unitPrice, quantity, currency }) {
      return emit('add_to_cart', {
        currency,
        value: unitPrice * quantity,
        items: [{ item_id: sku, price: unitPrice, quantity }],
      });
    }

With Google Tag Manager, set up the native GA4 Event tag and enable its ecommerce data from the data layer for the matching Custom Event triggers. Check the emitted item parameters and confirm receipt in an authorized test property. Apply your own tagging and consent configuration before enabling live delivery.

- Use an opaque order ID for both purchase and refund. Each emitter remembers the purchase IDs it queued for its lifetime. A new emitter, reload or separate tab has its own memory. This local guard has no knowledge of delivery, other tabs or server-side idempotency. Repeated partial refunds can share the original order ID and require their own application-level duplicate prevention.
- Supply the item subtotal in value, using discounted unit prices if applicable. Keep tax and shipping separate. Use the correct uppercase ISO 4217 currency from your platform. The kit validates its format and basic value types. It leaves value reconciliation and currency validity to the source system.
- Provide promotion_id or promotion_name on the promotion event or at least one item. A select_promotion without items requires the identity on the event. Use a unique ID for each selected list where available. Include item identifiers in a partial refund for item-level reporting. The kit requires one item for select_item, caps items at 200 entries, and accepts a refund containing just the original transaction ID.
- The emitter allows prescribed fields and rejects unknown ones. Review allowed field values as well. Send catalog metadata and opaque transaction IDs. Keep customer-identifying data, contact details, payment data and arbitrary objects out of these payloads.
- A successful return indicates the messages were queued. A repeated purchase in the same emitter returns false.

[Google Analytics ecommerce documentation](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce)
