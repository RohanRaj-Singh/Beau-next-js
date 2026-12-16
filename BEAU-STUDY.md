# BEAU — Brand & Asset Study

_Reconnaissance for the Next.js / WooCommerce rebuild of beau.pk._

## 1. What BEAU is

- **Brand:** BEAU Natural Care
- **Tagline:** “Feel the Natural Beauty”
- **Market:** Pakistani skincare, priced in PKR (`₨`), sold on beau.pk
- **Stack of the original:** WordPress + WooCommerce, Rey theme
- **Live data source:** the public WooCommerce Store API at
  `https://beau.pk/wp-json/wc/store/v1/products` (verified working, no key required)

## 2. The catalogue (from the WooCommerce Store API)

Eight products are published. All are skincare; the original categories are empty
(“Uncategorized”), and several products are WooCommerce **external** products, so
add-to-cart is handled on the original site.

| # | Product | Price | Was | Type | Storefront category |
|---|---------|-------|-----|------|---------------------|
| 1 | Beau advanced peptide serum | Rs 1,999 | Rs 2,250 | external | Serums |
| 2 | Beau body lotion | Rs 699 | Rs 800 | external | Body |
| 3 | Beau Whitening and anti-aging soap | Rs 699 | Rs 800 | external | Cleansers |
| 4 | Beau luxury face cream | Rs 699 | Rs 800 | external | Moisturisers |
| 5 | Beau overnight cream and Facewash | Rs 2,299 | Rs 2,500 | external | Sets |
| 6 | Beau essence soap | Rs 699 | Rs 800 | simple | Cleansers |
| 7 | Beau over Night Cream – Deep Hydration & Skin Regeneration | Rs 1,399 | Rs 1,500 | simple | Moisturisers |
| 8 | Beau Clarity Revive Face Wash – Deep Cleansing & Hydration | Rs 899 | Rs 1,000 | simple | Cleansers |

Original product claims, kept close to the source:

- Peptide serum — “Enhance whitening, fade pigmentation and clear your skin.”
- Body lotion — “Moisturize and soft your skin.”
- Whitening soap — “Reduce wrinkle and tight your skin.”
- Luxury face cream — “Hydrate your skin, enhance whitening and fade pigmentation.”
- Overnight duo — “Enhance whitening and fade pigmentation.”
- Essence soap — “Clear acne enhance whitening (for oily skin).”
- Overnight cream — deep hydration, skin regeneration, collagen-boosting, overnight repair.
- Clarity face wash — deep cleansing, removes dirt and oil, keeps skin hydrated.

**Catalogue notes:** no ingredient lists or INCI data are published in the Store
API; no review counts or ratings are populated; product descriptions range from
one line to a full marketing block.

## 3. The asset library

33 files were harvested into `public/beau/` (originals kept in `beau-assets/original/`,
~14 MB). Aspect ratios were measured with `sharp`/System.Drawing; all files opened
without errors.

### Brand

| File | Size | Notes |
|------|------|-------|
| `brand/wordmark.png` | 470×308 | The script “Beau” signature, charcoal ink, transparent background |
| `brand/crest.png` | 600×600 | Ornate square crest in ivory/gold, transparent background |
| `brand/champagne-tile.png` | 600×600 | Champagne-coloured square marque |

### Products

| File | Size | Ratio |
|------|------|-------|
| `products/advanced-peptide-serum-01.jpg` | 895×1120 | 0.80 |
| `products/advanced-peptide-serum-02.jpg` | 895×1120 | 0.80 |
| `products/body-lotion-01.jpg` | 1188×1194 | 0.99 |
| `products/whitening-soap-01.jpg` | 704×1525 | 0.46 |
| `products/whitening-soap-02.jpg` | 896×1195 | 0.75 |
| `products/luxury-face-cream-01.png` | 768×1365 | 0.56 |
| `products/luxury-face-cream-02.png` | 1152×922 | 1.25 |
| `products/overnight-duo-01.jpg` | 1115×1113 | 1.00 |
| `products/overnight-duo-02.jpg` | 1024×949 | 1.08 |
| `products/overnight-duo-03.jpg` | 896×1116 | 0.80 |
| `products/overnight-duo-04.png` | 1024×1024 | 1.00 |
| `products/cleanser-kit-01.png` | 896×1195 | 0.75 |
| `products/essence-soap-01.png` | 1152×922 | 1.25 |
| `products/essence-soap-02.png` | 896×1195 | 0.75 |
| `products/night-cream-01.png` | 1024×1024 | 1.00 |
| `products/night-cream-02.jpg` | 1080×1080 | 1.00 |
| `products/night-cream-03.png` | 1024×1024 | 1.00 |
| `products/night-cream-04.png` | 1024×1024 | 1.00 |
| `products/face-wash-01.png` | 896×1195 | 0.75 |
| `products/face-wash-02.jpg` | 896×1116 | 0.80 |

### Editorial

`editorial/editorial-hero.jpg` (1920×1920) is the largest available image and the
only one fit for a full-bleed hero. The remaining editorial images are square or
portrait (896–1115 px), with `avatar.png` at 150×150 for testimonials.

## 4. Visual language

- Warm neutral product photography: cream, sand and taupe studio sweeps with the
  product as the only subject and generous negative space.
- Packaging supplies the contrast: amber glass, black caps, minimal labels.
- The brand marks are high-contrast script (wordmark) and ornamental gold (crest) —
  a feminine, ceremonial pairing.
- Portrait crops dominate for bottles/jars; square crops dominate for editorial
  and category tiles.
- The inspiration reference (Aurelia mock-up) points to ivory/champagne grounds,
  antique-gold accents, a high-contrast serif with an italic gold second line,
  marble product staging, circular trust icons and lots of air.

## 5. Content inventory of the original site

- **Navigation:** Home, Shop, About, Journal, Contact us, account, search, bag.
- **Homepage:** hero “Feel the Natural Beauty”, trust badges, testimonial,
  newsletter (10% off), category strip (Lips / Eyes / Cheeks), best sellers,
  editorial image trio, routine finder, Vogue quote, Instagram strip, pledges
  (forests, free express shipping over Rs 2,000, 7-day returns), newsletter, footer.
- **About:** “Clean, skin-centric beauty”, manifesto copy, two brand pillars,
  Vogue quote, Instagram grid.
- **Journal:** eight posts; most are placeholder lorem content from the theme.
- **Policies:** returns & exchanges, privacy, terms.
- Social links in the footer are placeholders on the original site.

## 6. Gaps & honest limitations

- The original shop exposes **no real categories** (Eyes/Lips/Cheeks are empty);
  the rebuild groups the eight products into editorial categories instead.
- No ingredient lists, shade ranges, or product reviews are published.
- This session could not visually inspect every image (image tooling returned
  encoded data for some readers). Dimensions, file health and colour statistics
  were verified programmatically; product-type labels come from the Store API
  and packaging form, not from reading each label.
- The three decorative assets that failed to download (`stars-curr.svg`,
  `deco_02.png`, `find-2.jpg`) are decorative theme files; the rebuild draws its
  own ornaments instead.
