# Taste

## Communication / UX copy
- Customer-facing copy and UI must stay platform-agnostic: never surface backend/infra details (WooCommerce, WordPress, "shop at beau.pk" links) to shoppers — the storefront should read as the brand's own site. Confidence: 0.85

## Workflow
- Expects features shipped complete rather than as mock-ups: all required pages (account, etc.) and full end-to-end flows that are actually verified against the live backend before being called done. Confidence: 0.7
- Treats the WordPress/WooCommerce backend as the single source of truth for a headless theme: live commerce data (catalogue, shipping rates, payment methods, ratings, reviews) should be read from the backend rather than hardcoded, and backend content should be kept in sync when the theme has better copy. Confidence: 0.8
