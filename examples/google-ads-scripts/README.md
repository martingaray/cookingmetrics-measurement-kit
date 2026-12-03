# Google Ads Scripts

[Repository guide](../../README.md) · [All examples](../README.md)

These independent scripts use the Google Ads Scripts editor for one advertiser account at a time. In an account you are authorized to inspect, paste a single script into a new script, review the query, authorize access and use Preview to inspect the logs. Confirm that the account is the intended one before executing. Output stays in the execution log. Treat campaign and conversion action names as account information.

- [Campaign performance](campaign-performance.js) queries the last seven completed days in the account time zone, logs campaign-level impressions, clicks and conversions, and converts cost micros to standard units of the account currency. Conversions may be fractional and can continue processing after the date range ends. Campaign reporting can omit records with no reportable activity.
- [Conversion action inventory](conversion-action-inventory.js) logs the ID, name, status, category, type and primary_for_goal for visible actions. Custom goals and campaign-specific conversion settings can affect which actions are used for bidding. Review them separately when diagnosing campaign behavior.

Each script reads via AdsApp.search and writes log entries. The local tests use simulated account responses.

[Google Ads Scripts reports](https://developers.google.com/google-ads/scripts/docs/concepts/reports) · [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) · [Conversion action fields](https://developers.google.com/google-ads/api/fields/latest/conversion_action)
