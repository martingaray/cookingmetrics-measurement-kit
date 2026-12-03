# Google Ads: website conversions and account scripts

## Website conversions

Create a conversion action and obtain its destination ID and label from the intended Ads account. Use either the native GTM Google Ads Conversion Tracking tag or the direct gtag example; do not install both for the same action.

Map the confirmed order's value, currency and stable transaction ID. Choose the conversion value definition deliberately: it may differ from GA4 ecommerce revenue, but the difference must be documented. A checkout click is not a purchase. Confirm Google tag/linking requirements in the current account setup and official documentation.

If importing a GA4 purchase while also sending a native Ads purchase, review primary/secondary goals and campaign goal configuration to avoid bidding twice on the same business outcome. Transaction IDs are not a universal deduplication key across distinct conversion actions. Custom goals need particular attention; the primary_for_goal flag alone does not describe every bidding configuration.

## Account scripts

The files under `examples/` identified as Google Ads Scripts run in Google Ads, not the website, Node.js or GTM. Review the source, paste one script per script entry, authorize the intended account and run Preview first. They query data and write logs; they do not change bids, budgets, ads or conversion settings.

Campaign reports use a completed-day range in the account timezone. Recent conversion data can still change because of reporting and attribution delay. Cost micros must be divided by 1,000,000; monetary output uses the account currency. Zero conversions is a review signal, not proof of broken tracking. Keep logs private: real account names and results are business information.

The conversion-action inventory describes configuration, not event delivery or attribution accuracy. These queries are tested with mocks, not against a real account. API field availability and permissions require a Preview check in the actual account.

## Deliberate boundaries

Enhanced conversions, offline conversion uploads, customer data, credentials and automated campaign mutations are not included in this initial kit. They require separate consent, identity, retention and account-specific designs. Never put email, phone, address or API secrets into GA4 event parameters.
