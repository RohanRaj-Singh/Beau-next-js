# BEAU Natural Care — Headless Storefront

A quiet-luxury, animated storefront theme for **BEAU Natural Care** (beau.pk), built
with Next.js 16 App Router and wired headlessly to the WordPress + WooCommerce site
at **api.beau.pk**.

**api.beau.pk is the source of truth.** Products, prices, categories, ratings,
reviews, orders and journal posts live there; this Next.js site is the
customer-facing theme. Shoppers never see WooCommerce or WordPress branding.

The design is inspired by the supplied Aurelia skincare reference: ivory and
champagne grounds, antique gold, editorial serif typography, arched product frames
and slow, deliberate motion.

## Stack

- **Next.js 16** (App Router, Turbopack) + React 19 + TypeScript
- **Tailwind CSS 3** with a custom BEAU design system
- **Motion** (`motion/react`) for reveals, parallax, marquees and the cart drawer
- **Zustand** (persisted) for the bag, wishlist and recent orders on this device
- **WooCommerce REST (`wc/v3`)** as the commerce backend at `api.beau.pk`
- **WordPress REST** for journal posts (curated fallback when no real posts exist)
- `next/font` (Cormorant Garamond + Jost), `next/image`, `sharp`

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Production checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Environment

Copy `.env.example` to `.env.local` (it is gitignored) and fill in:

```bash
WOO_BASE_URL=https://api.beau.pk
WC_CONSUMER_KEY=ck_...
WC_CONSUMER_SECRET=cs_...

# Only needed to push journal posts / policy pages to WordPress
WP_USERNAME=
WP_APP_PASSWORD=
```

Set the same variables in the Vercel project so production builds and runtime can
reach `api.beau.pk`. Without credentials the site falls back to the editorial
catalogue in `src/data/catalog.ts` and checkout reports that it is briefly
unavailable.

## Pages

- `/` — home, hero, new arrival, bestsellers, ritual finder, journal teaser
- `/shop` — live collection with category filters and sorting
- `/product/[slug]` — gallery, accordions, star rating, approved reviews, review
  form, related loop (from WooCommerce cross-sells)
- `/cart` — bag with live shipping estimate and total
- `/checkout` — contact, delivery, payment (enabled WooCommerce gateways) and order
  summary; places a real order in WooCommerce
- `/checkout/success` — order confirmation and payment details
- `/account` — recent orders on this device + order lookup (no password needed)
- `/track-order` — look up any order by order number and billing email
- `/wishlist` — heart-saved pieces kept on this device
- `/faq`, `/policies/shipping-returns`, `/policies/privacy`, `/policies/terms`
- `/journal`, `/journal/[slug]` — WordPress posts when real posts exist, otherwise
  the curated BEAU journal entries
- `/about`, `/contact`

## WooCommerce integration

`src/lib/woo.ts` is the server-only WooCommerce layer:

- **Catalogue (source of truth):** reads all published products from
  `GET /wp-json/wc/v3/products?per_page=100&context=edit` and enriches them with
  editorial assets (pretty slugs, local imagery, badges) by product ID from
  `src/data/catalog.ts`. New products added in WooCommerce appear automatically.
  If the REST API is unreachable it falls back to the public Store API, then the
  editorial catalogue, so the site always builds.
- **Ratings & related loop:** `average_rating`, `rating_count` and `related_ids`
  come from WooCommerce. `_beau_subtitle` and `_beau_how_to_use` product meta hold
  the editorial subtitle and usage instructions.
- **Reviews:** approved reviews are read from `products/reviews`; submissions go
  through `POST /api/reviews` and are created in WooCommerce with status `hold` for
  moderation.
- **Cart & checkout:** the bag is persisted in the browser and checked out entirely
  within the theme. `POST /api/checkout` re-prices every line against WooCommerce,
  validates stock, applies the store's shipping policy (Pakistan shipping zone;
  complimentary over Rs 2,000) and creates the order via `wc/v3/orders` with the
  enabled payment gateways (currently cash on delivery). Confirmation is rendered at
  `/checkout/success`; `/track-order` verifies by order number + billing email.
- **Shipping & payment:** read from WooCommerce shipping zones and payment gateways
  at request time, so the theme follows the store configuration.

## Content sync scripts

- **`npm run sync:woo`** — dry-runs the product copy (name, short/long description,
  `_beau_subtitle`, `_beau_how_to_use`) against WooCommerce; add `-- --apply` to
  write. `--categories` also creates/assigns editorial categories, `--prices` syncs
  regular/sale prices, and `--ids 790,784` limits the run. Applied runs save a JSON
  backup under `scripts/backups/` (gitignored). All 9 live products currently have
  the editorial copy and categories synced.
- **`npm run sync:wp`** — dry-runs pushing the curated journal posts (with featured
  images) and the three policy pages to WordPress; add `-- --apply` to write.
  Requires `WP_USERNAME` and `WP_APP_PASSWORD` (wp-admin → Users → Profile →
  Application Passwords). The theme automatically switches the journal to real
  WordPress posts once real posts exist; the leftover demo/lorem posts on
  api.beau.pk are filtered out.

## Project structure

```
src/app/            routes, layout, template, global styles
src/components/     home, product, shop, cart, checkout, account, contact, layout, ui
src/data/           editorial catalogue, policies, site links
src/lib/            WooCommerce/WordPress clients, cart/orders/wishlist stores, utils
scripts/            WooCommerce + WordPress content sync scripts
public/beau/        brand, product and editorial imagery
beau-assets/        original downloads from beau.pk + inspiration reference
screenshots/        Playwright captures of every page (desktop + mobile)
```

## Documentation

- `BEAU-STUDY.md` — brand, catalogue, asset inventory and content study
- `DESIGN.md` — palette, type, layout, motion and component direction
- `docs/VISUAL-ASSET-AUDIT.md` — what exists, what repeats, what is missing
- `docs/AI-IMAGE-GENERATION-PROMPTS.md` — copy-paste prompt pack and manifest

## Asset provenance

All imagery is © BEAU Natural Care. Product names, prices and descriptions belong
to BEAU.

## Known limitations

- **WordPress content:** api.beau.pk still holds 8 demo/lorem posts and ReyTheme
  placeholder pages. The theme hides the demo posts and hosts its own policy pages;
  run `npm run sync:wp -- --apply` once `WP_USERNAME` / `WP_APP_PASSWORD` are set to
  publish the curated journal posts and policies there.
- **Account:** no password login (the JWT plugin is not installed on api.beau.pk).
  Recent orders stay in the browser on this device, and any order can be looked up
  by order number + billing email.
- **Reviews:** WooCommerce currently has no approved reviews, so product pages show
  the empty state and review form; stars populate automatically as reviews are
  approved.
- **Payment:** cash on delivery is the only gateway enabled in WooCommerce.
- **Shipping:** the live flat rate is Rs 300 (read from WooCommerce). If shipping
  zones cannot be read, checkout falls back to Rs 250.
