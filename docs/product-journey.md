# Repository → articles → GTM Wizard

## Purpose

Provide useful, independently runnable measurement examples and help readers discover GTM Wizard when container review becomes relevant. The intended product model is freemium, as defined by the owner; public access, free-tier limits and upgrade terms must be verified before being advertised.

## Link contract

- README: primary discovery CTA to the product page after the repository purpose.
- Article map: contextual links to each relevant article and a product discovery CTA.
- Validation guide: contextual CTA when the reader reaches container review.
- Future article backlinks: link directly to the relevant example folder, with the public repository root as the fallback. These backlinks are not installed by creating this repository.
- Keep code and tests fully usable without registration. Do not imply that account scripts or GA4 report receipt are validated by a static container analyzer.

External links from GitHub to CookingMetrics use `utm_source=github`, `utm_medium=referral`, `utm_campaign=measurement_kit` and a placement-specific `utm_content`. Never add UTM parameters to internal site navigation. UTMs identify inbound visits when captured by the site's analytics; they do not measure anonymous GitHub browsing or prove a registration.

## Current CTA and future transition

Current: “Conocé GTM Wizard y pedí una demo”, matching the public page on 2026-12-03. After public freemium access is verified, review the actual onboarding URL, free capabilities and limits, then update the CTA and add a tested onboarding walkthrough. Do not invent an application path.

## Measurement proposal

Evaluate GitHub-origin landing sessions and engaged sessions by placement, then demo requests or registrations only after their successful completion is actually instrumented. Activation should mean a completed useful product action, such as a first finished container review, with the exact event defined by the application owner. Paid conversion is a separate later stage. No baseline or conversion lift is claimed. Exclude the current day and wait at least 24 hours after period end in the property timezone; late reporting can remain provisional.
