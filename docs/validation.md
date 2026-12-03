# Validation and troubleshooting runbook

## Evidence levels

1. **Local tests:** schema and helper behavior with fixtures.
2. **Application:** event emitted only after the correct business action.
3. **GTM Preview:** expected event, variables, consent state and one intended tag fire.
4. **Network and Google diagnostics:** expected destination and payload; no duplicated integration. Redact identifiers in shared evidence.
5. **Processed reports:** confirm the tested transaction after processing and compare with the order system. DebugView alone is not processed revenue evidence.

## Acceptance checklist

- [ ] Correct test account/property/container and hostname.
- [ ] Successful and failed actions tested separately.
- [ ] Numeric currency/value/quantity and correct SKU.
- [ ] List and promotion identity survive the relevant selection.
- [ ] Purchase comes from confirmed order state with stable ID.
- [ ] Refresh and repeated callbacks do not create unintended purchases.
- [ ] Partial refund reconciles to original order and returned quantity.
- [ ] No PII in search, URLs, item names or custom parameters.
- [ ] Consent default, accept, reject and withdrawal tested with storage and network evidence.
- [ ] GA4 and Ads routing checked separately.
- [ ] Processed results reconciled, with date range and property/account timezone recorded.
- [ ] Container version and rollback target recorded before publication.

| Symptom | Investigate | Evidence needed |
|---|---|---|
| dataLayer event but no GA4 event | Trigger, destination, consent, blocking | Preview and network |
| Revenue doubled | Multiple containers, direct + GTM tags, retries | Per-order event trace |
| Old items on a new event | Missing ecommerce reset | Consecutive dataLayer messages |
| Missing list attribution | List context absent on selection | Source list and selected item |
| Ads differs from GA4 | Conversion definitions, attribution, timezone, reporting delay | Matched scope and order reconciliation |
| Search contains PII | Unrestricted free text | Synthetic validation cases; never publish real terms |
| No requests after reject | Basic consent mode or blocking may be intentional | Agreed mode and CMP configuration |
| Requests after reject | Advanced mode may send cookieless pings | Consent flags, storage and payload |

Use synthetic test data. Do not post raw container exports, network HARs or real account logs in public issues. Structural review with [GTM Wizard](gtm-wizard.md) complements these checks; it does not replace runtime validation.
