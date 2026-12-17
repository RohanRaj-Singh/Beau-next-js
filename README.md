# BEAU Natural Care — Luxury WooCommerce Storefront

A quiet-luxury, animated storefront for **BEAU Natural Care** (beau.pk), built with
Next.js 16 App Router and wired to the public **WooCommerce Store API**.

The design is inspired by the supplied Aurelia skincare reference: ivory and
champagne grounds, antique gold, editorial serif typography, arched product frames
and slow, deliberate motion.

## Stack

- **Next.js 16** (App Router, Turbopack) + React 19 + TypeScript
- **Tailwind CSS 3** with a custom BEAU design system
- **Motion** (`motion/react`) for reveals, parallax, marquees and the cart drawer
- **Zustand** (persisted) for the bag
- **WooCommerce Store API** for live product data from beau.pk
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

## WooCommerce integration

`src/lib/woo.ts` reads products from:

```
${WOO_BASE_URL}/wp-json/wc/store/v1/products?per_page=50
```

`WOO_BASE_URL` defaults to `https://beau.pk`; override it in `.env.local`:

```bash
WOO_BASE_URL=https://beau.pk
```

The Store API is public for product reads. Live prices, sale prices and
purchasability are merged over the editorial catalogue in `src/data/catalog.ts`;
if the store is unreachable the catalogue is used as-is, so the site always builds.

**Cart & checkout:** the bag is a local preview persisted in your browser. Checkout
opens WhatsApp with the order pre-filled (products, quantities, line totals,
subtotal and an optional note) addressed to BEAU on +92 333 8889944, via
`src/lib/whatsapp.ts`. No payment is processed on the site.

## Project structure

```
src/app/            routes, layout, template, global styles
src/components/     home, product, shop, cart, contact, layout, ui
src/data/           editorial catalogue, journal, site links
src/lib/            Store API client, cart store, motion tokens, utils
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

All imagery is © BEAU Natural Care, downloaded from beau.pk for this rebuild.
Product names, prices and descriptions belong to BEAU.

## Known limitations

- No admin credentials: checkout is a WhatsApp order handoff, not a payment flow.
- The original store has no populated categories, ingredient lists or reviews;
  the catalogue groups and copy are editorial.
- Journal entries are sample editorial content.
