# Event contract and trigger catalog

This kit intentionally uses a stricter subset of GA4 than the complete Google specification. Read the module API for exact accepted fields. Keep one owner per event: the application publishes business facts; GTM routes them to destinations.

| Event | Trigger after | Data to check | Common mistake |
|---|---|---|---|
| view_promotion | A promotion becomes visible under your documented visibility rule | promotion identity, creative, related item | Every carousel render counted as a new view |
| select_promotion | User selects the promotion | Same promotion identity | Counting unrelated navigation |
| view_item_list | Items become visible in a named list | items, list ID/name, index | Sending an entire invisible catalog |
| select_item | User selects a list item | Selected item and original list | Losing list context on navigation |
| view_item | Product detail is displayed | Current SKU, variant, price, currency | Parent ID replacing the selected SKU |
| add_to_cart | Cart mutation succeeds | Added quantity, not cart total | Counting a click even when stock validation fails |
| remove_from_cart | Removal succeeds | Removed quantity | Sending remaining quantity |
| add_to_wishlist | Wishlist update succeeds | Saved item | Counting failed requests |
| view_cart | Cart is displayed | Full displayed cart | Confusing it with a cart mutation |
| begin_checkout | Checkout starts | Current cart and value | Repeating on each checkout step |
| add_shipping_info | Shipping choice is accepted | shipping_tier and current cart | Sending personal address |
| add_payment_info | Payment method is accepted | payment_type and current cart | Sending card data |
| purchase | Backend confirms the chosen completed-order state | Stable transaction_id, currency, items, value, tax, shipping | Treating payment attempt as revenue |
| refund | Backend confirms refund | Original transaction_id, refunded items/quantities/value | Negative purchase or full refund for partial return |
| search | Sanitized search is submitted | search_term | Sending email, order number or other free-text PII |
| generate_lead | Server accepts a valid lead | Nonpersonal category and optional value/currency | Counting form click or validation error |

Promotion reporting needs associated items; a selection without items can describe the action but should not be expected to populate item-based promotion reports. Include promotion_id or promotion_name on the event or related item.

## Monetary semantics

Use numbers, never localized strings (`1299.50`, not `"1.299,50"`). Define prices after discounts. Ecommerce value is the sum of item price × quantity; tax and shipping are separate. Do not subtract item discount a second time. Use the currency of the transaction, not an inferred visitor location. Keep SKU identity aligned with the catalog.

For partial refunds send the refunded quantities and their value. Refund processing belongs to an authorized backend workflow; a browser example describes the payload and is not a reliable refund delivery system. Never add API secrets to browser code.

## Regional fixtures and adaptation

These are fictional implementation scenarios, not tax or legal guidance. The same event contract applies; monetary values must come from the store backend.

| Market | Concrete scenario | Currency |
|---|---|---|
| Argentina | A shoe order paid in installments: record the order's item value once, not one purchase per installment | ARS |
| Mexico | A two-item cart with one item returned: refund only that item's quantity | MXN |
| Chile | A product list with prices shown without fractional digits: still send numeric values | CLP |
| Brazil | A Pix payment pending confirmation: wait for the agreed completed-order state | BRL |
| Uruguay | A store charging in USD: use USD when that is the actual transaction currency, not UYU inferred from location | USD |
| United States | An order with shipping and tax: keep those separate from ecommerce item value | USD |
| Europe — Spain | A EUR catalog: define consistently whether the backend unit price excludes tax, and reconcile separate tax totals | EUR |

This is a technical reference, not a claim that every payment provider, tax treatment or product feature is available in each country.
