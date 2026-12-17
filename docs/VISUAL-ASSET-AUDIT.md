# BEAU — Visual Asset Audit

_Scope: the Next.js storefront in this repository, its WooCommerce product feed and
the imagery downloaded from beau.pk. Read with `docs/AI-IMAGE-GENERATION-PROMPTS.md`,
which specifies the missing assets._

## 1. Method

- Inspected every route and component that renders imagery (`src/app`, `src/components`).
- Queried the live WooCommerce Store API for product names, prices and image sets.
- Measured downloaded files with `sharp`/System.Drawing (dimensions, aspect ratio,
  dominant colour).
- Could not visually inspect every photograph in this session (image tooling returned
  encoded data for some readers). Findings about image _content_ come from the
  product feed, packaging form and the art-direction studies; findings about
  _dimensions and reuse_ are verified.

## 2. Brand identity, observed

| Element | What exists |
|---|---|
| Wordmark | Script “Beau” signature, warm charcoal ink, transparent PNG |
| Crest | Ornate square gilt crest, ivory/gold |
| Palette | Warm neutrals: cream, sand, champagne, amber glass, near-black caps; gold accent |
| Typography (new storefront) | Cormorant Garamond display + Jost UI |
| Product photography | Studio sweeps, single product, soft daylight, long warm shadows |
| Editorial photography | Square and portrait lifestyle/still-life sets from beau.pk |

Products are skincare (serums, creams, soaps, washes, lotion). Packaging labels are
minimal and largely illegible at web sizes. There are no published ingredient lists.

## 3. Homepage image inventory

| Section | Component | Current imagery | Type | Reuse | Verdict |
|---|---|---|---|---|---|
| Header | `layout/Header.tsx` | `brand/wordmark.png` | Brand | Every page | Keep |
| Hero collage | `home/Hero.tsx` | Serum, face cream, night cream product shots | Product ×3 | Serum also used 4 more times | Keep products; **backdrop is an empty gradient → needs campaign image** |
| Hero background | `home/Hero.tsx` | None (champagne gradient) | Missing | - | **Replace with model/campaign photography (HERO-01/02)** |
| Trust bar | `home/TrustBar.tsx` | Inline SVG icons | UI | — | Keep |
| New arrival | `home/NewArrival.tsx` | Product image fallbacks | Product | New section | **Needs serum campaign + lifestyle imagery (SERUM-01/02)** |
| Ritual triptych | `home/CategoryTriptych.tsx` | Face wash, serum, night cream product shots | Product as banner | High | **Unsuitable as category banners → CAT-01/02/03** |
| Bestsellers | `home/Bestsellers.tsx` | Four product shots | Product | Correct use | Keep |
| Campaign panel | `home/CampaignBanner.tsx` | `editorial/mood-01.jpeg` + serum thumb | Editorial + product | Medium | Keep for now |
| BEAU standard | `home/Standard.tsx` | `editorial/mood-06.jpeg` | Editorial | Low | Keep |
| Quote band | `home/EditorialBand.tsx` | `editorial/editorial-hero.jpg` | Editorial | Low | Keep |
| Ritual finder | `home/RitualFinder.tsx` | Product shots per concern | Product | Serum ×2 concerns | Keep (functional use) |
| Testimonial | `home/Testimonial.tsx` | `editorial/avatar.png` | Portrait | Low | Keep |
| Journal teaser | `home/JournalTeaser.tsx` | `mood-02`, `mood-05`, `still-01` | Editorial | Medium | Keep; portrait images are cropped into 4:3 |
| Newsletter | `home/Newsletter.tsx` | `brand/crest.png` watermark | Brand | Low | Keep |
| Footer | `layout/Footer.tsx` | `brand/crest.png` | Brand | Low | Keep |

### Repetition map (rendered homepage, initial state)

- **Advanced Peptide Serum** (`id 790`): hero, ritual triptych, bestsellers, campaign
  product card, ritual finder → **5 appearances**.
- **Luxury Face Cream** (`762`): hero, bestsellers (+ ritual finder when selected) → 2–3.
- **Clarity Revive Face Wash** (`553`): triptych, ritual finder → 2.
- **Body Lotion** (`784`) and **Essence Soap** (`620`): bestsellers/finder only.
- **Overnight Cream** (`555`): hero (+ finder) → 1–2.

The product photography itself is cohesive and should not be replaced. The problem is
_product images standing in for campaign, category and model imagery_.

## 4. Missing / unsuitable imagery

| Priority | Asset | Why |
|---|---|---|
| P1 | Hero model background, desktop | The hero has no human presence; the full-width banner is an empty gradient |
| P1 | Hero model backdrop, mobile | Independent portrait composition required; the desktop crop is too thin |
| P1 | Serum campaign portrait | The new serum has no dedicated campaign visual |
| P2 | Serum lifestyle strip | The new-arrival section needs a second, non-packshot image |
| P2 | Cleanse category banner | Product shot currently used as category art |
| P2 | Treat category banner | Same |
| P2 | Nourish category banner | Same |
| P3 | Additional promotional/lifestyle photography | Only if the campaign panel is refreshed later |

## 5. Keep unchanged

- All product packshots and gallery images (cards, PDP, ritual finder).
- Wordmark, crest, champagne marque.
- Editorial mood images already used in the journal, quote band and standard section.
- The testimonial avatar.

## 6. The serum, verified from WooCommerce

| Field | Value |
|---|---|
| WooCommerce name | Beau advanced peptide serum |
| WooCommerce ID | `790` |
| WooCommerce slug | `product-8` |
| Local storefront slug | `advanced-peptide-serum` |
| Price / regular | Rs 1,999 / Rs 2,250 |
| Type | External (add-to-cart on beau.pk) |
| Images | `public/beau/products/advanced-peptide-serum-01.jpg`, `-02.jpg` |
| Category | Uncategorised on beau.pk; **Serums** in the storefront |

The Store API also lists a newer product, **Beau Skin Clarity Collection**
(`id 792`, Rs 3,499). It is a collection, not a serum, so it is not the product
featured in the serum launch module. The only product whose name contains
“serum” is `790`, and it is the product marked “NEW” on beau.pk.

## 7. Responsive facts that shape the prompts

| Slot | Desktop ratio | Mobile ratio | Notes |
|---|---|---|---|
| Hero full-bleed background | ≈ 2:1 at 1440, ≈ 2.7:1 at 1920 | ≈ 0.6 | `object-cover`; headline occupies the left 45% on desktop |
| New-arrival campaign | 4:5 | 4:5 | Product card overlaps the bottom-right corner |
| New-arrival lifestyle | 16:9 | 16:9 | Maximum width 28rem |
| Category cards | 3:4 | 3:4 | Full-bleed with a dark bottom gradient and labels |

Keep the model's face inside the central horizontal band of the hero: the banner
is ≈ 2:1 at 1440 px and ≈ 2.7:1 on very wide screens, so the top and bottom crop
first. Leave the left 45% quiet for the headline.
