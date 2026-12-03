# GA4 search and lead fixtures

[Repository guide](../../README.md) · [All examples](../README.md) · [Emitter source](../../src/data-layer.js)

The [fixtures](fixtures.js) show two standalone recommended GA4 events outside the ecommerce namespace.

- Queue search when the site performs a search. Only pass terms approved by your privacy design. Search boxes can receive email addresses, phone numbers, order numbers or sensitive information. Choose an approved search taxonomy or suppress collection when a term cannot safely be sent. Check whether enhanced measurement already emits view_search_results and define how each event will be used.
- Queue generate_lead after the back end confirms receipt of a lead. Send a controlled lead_source value, such as Contact form. When a business-defined value is available, send currency along with value. Keep form fields and contact details in the application.

With Google Tag Manager, use native GA4 Event tags and matching Custom Event triggers. Map search_term only for search. Map lead_source, value and currency only where available for generate_lead. The emitter clears any earlier values for those three lead parameters before each lead. Verify handling of cleared variables in Preview so that omitted fields stay absent from the outgoing event.

[GA4 recommended events](https://developers.google.com/analytics/devguides/collection/ga4/reference/events)
