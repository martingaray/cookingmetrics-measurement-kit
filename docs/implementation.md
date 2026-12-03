# Implement dataLayer → GTM → GA4

## 1. Establish ownership

Choose the application event source, backend confirmation state, SKU definition and transaction ID before installing tags. Initialize `window.dataLayer = window.dataLayer || []`; never overwrite an existing queue. Emit the event name and its data together. Clear the ecommerce object before a new ecommerce event to avoid stale values.

Use one integration route for each destination. Do not deploy both a GTM event tag and direct gtag event for the same GA4 action. These examples do not load a Google tag or install a container.

## 2. Configure the test container

1. Create an isolated workspace and save a version/export of the existing container.
2. Configure the native Google tag / GA4 destination with the test measurement ID.
3. Create an anchored Custom Event trigger covering only the ecommerce events implemented by your application. Do not match every dataLayer event.
4. Create a native GA4 Event tag using the built-in Event variable for the event name. Enable ecommerce data from the data layer where supported by the tag interface. Confirm the final event payload in Preview.
5. For non-ecommerce events create explicit mappings: `search_term` for search, and the accepted lead parameters for generate_lead. Data Layer Variables use version 2 and exact case-sensitive paths.
6. Configure consent with your CMP and native/template Consent APIs at Consent Initialization. Do not paste direct gtag consent code into a Custom HTML tag.

| Source path | Destination | Scope |
|---|---|---|
| ecommerce.items | GA4 items | item array |
| ecommerce.currency | GA4 currency | event |
| ecommerce.value | GA4 value | event |
| ecommerce.transaction_id | GA4 transaction_id | purchase/refund |
| ecommerce.tax / ecommerce.shipping | GA4 tax / shipping | purchase |
| ecommerce.shipping_tier | GA4 shipping_tier | add_shipping_info |
| ecommerce.payment_type | GA4 payment_type | add_payment_info |
| ecommerce.promotion_id / ecommerce.promotion_name | GA4 promotion_id / promotion_name | promotion |
| ecommerce.creative_name / ecommerce.creative_slot | GA4 creative_name / creative_slot | promotion |
| ecommerce.item_list_id / ecommerce.item_list_name | GA4 item_list_id / item_list_name | list |
| ecommerce.coupon | GA4 coupon | checkout/purchase/refund |
| search_term | GA4 search_term | search |
| currency / value | GA4 currency / value | generate_lead only |
| lead_source | custom lead_source parameter | generate_lead only; register if reporting requires it |

Standard ecommerce fields do not need custom dimensions. Register genuinely custom reporting parameters with the appropriate event/item scope only when needed and supported. A parameter in DebugView does not guarantee availability in every standard report.

## 3. Control repetition and navigation

Record list/promotion impressions according to a documented visibility rule and reset scope. Preserve list context on selection; do not infer attribution from a later unrelated list. In SPAs, connect to application lifecycle events and remove obsolete listeners. Avoid repeated listeners on each route change.

An in-memory purchase guard only protects one emitter instance. It does not survive refresh, multiple tabs or server retries, and a queued event is not a delivery receipt. If a custom push hook throws after accepting a message, the outcome is uncertain; do not automatically retry. Inspect the queue and destination evidence before deciding how to recover. Use stable transaction IDs and an explicit backend reconciliation strategy. Do not store personal data in localStorage for deduplication.

## 4. Validate before publishing

Follow [the QA runbook](validation.md). Test failed add-to-cart, pending payment, reload, duplicate callback, partial refund and consent withdrawal. Publish only after review by the responsible operator. This repository never publishes a container.
