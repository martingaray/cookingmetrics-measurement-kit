# Direct Google tag consent and Ads conversion

[Repository guide](../../README.md) · [All examples](../README.md) · [Google tag helpers](../../src/google-tag.js)

These examples use a direct Google tag integration. When Google Tag Manager owns tagging, use its native Google Ads Conversion Tracking and consent mechanisms, such as a CMP template using the Tag Manager consent APIs.

## Consent

Call setDefaultConsent with the Google tag queue function on every page, before any configuration or event commands. Place the call in the bootstrap sequence so module loading cannot let tags run first. The helper sets ad_storage, analytics_storage, ad_user_data and ad_personalization to denied. Basic or advanced Consent Mode behavior depends on when the integration loads tags. In advanced mode, denied consent can still allow cookieless pings.

Call updateConsent only after the CMP resolves a stored or current choice. Pass granted or denied for each state the CMP explicitly resolved. Unspecified states retain their existing setting. Validate the first visit, returning visit, partial consent and withdrawal in an authorized test environment.

    import { setDefaultConsent, updateConsent } from './src/google-tag.js';

    // Call before Google tag config or event commands.
    setDefaultConsent(window.gtag);

    // Example argument for a confirmed choice from the CMP.
    updateConsent(window.gtag, {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });

## Google Ads conversion

The [reference callback](reference.js) maps a confirmed order to the conversion helper. Pass the exact destination from the authorized Google Ads conversion action in the AW-ID/label format. The syntax check cannot verify account ownership or action existence. Keep the transaction ID stable on retries and apply the conversion action's value definition. Review how any separate GA4 import or GTM tag counts the same outcome before enabling a destination used for bidding.

The helper expects a gtag function you supply. A call to that function is a queue operation, and delivery depends on the loaded tag, destination, consent state and browser.

[Google tag conversion guide](https://developers.google.com/tag-platform/devguides/conversions) · [Google consent guide](https://developers.google.com/tag-platform/security/guides/consent)
