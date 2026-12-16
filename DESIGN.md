# BEAU Storefront — Design Direction

## Concept

**Quiet botanical luxury.** The warmth of a Pakistani skincare house, edited like a
fashion magazine: ivory paper, antique gold, deep espresso ink, and photography that
lets the product breathe. Nothing clinical, nothing loud. The site should feel like a
slow morning, not a sale.

Reference: the supplied Aurelia luxury-skincare mock-up. We keep its discipline
(serif display + italic gold accent, product trio, circular trust marks, generous
whitespace) and give it BEAU's own voice.

## Palette

| Token | Hex | Use |
|-------|-----|-----|
| Bone | `#F7F1E6` | Page ground |
| Cream | `#FBF7EF` | Cards, alternate sections |
| Champagne | `#E9DBC7` | Image grounds, panels |
| Sand | `#D9C6AC` | Borders, warmth |
| Antique gold | `#B08A4F` | Large accents, rules, badges |
| Deep gold | `#7A5A28` | Small text on light grounds (AA) |
| Espresso | `#2A2018` | Ink, dark sections |
| Taupe | `#6F6254` | Body copy on light |
| Sage | `#7C8570` | Botanical accent |
| Blush | `#EAD9CF` | Soft gradient warmth |

## Typography

- **Display:** Cormorant Garamond (300–600, normal + italic). Large sizes, tight
  leading, gold italics for the emotional word in each headline.
- **Body/UI:** Jost (300–500). Small caps with wide tracking for eyebrows, labels
  and buttons.
- **Scale:** hero `clamp(3.2rem, 8vw, 7rem)`; section titles
  `clamp(2rem, 3.6vw, 3.2rem)`; body 14–16px; eyebrow 10–11px.

## Layout

- Max shell 78rem, 20–40px gutters.
- Hairline rules instead of cards or shadows; square corners on media.
- Asymmetry: offset columns, staggered grids, arched image frames.
- Dark espresso bands punctuate the ivory flow (editorial quote, ritual finder,
  footer).

## Motion

- Easing `cubic-bezier(0.22, 1, 0.36, 1)`; 450–950ms for reveals, 1.4s for image zooms.
- Masked line-by-line headline reveals on the hero; scroll reveals elsewhere.
- Gentle parallax on hero product arches and editorial imagery.
- Slow marquees, a rotating text ring, hover zooms, magnetic CTAs.
- Cart drawer slides in; badges and chips animate state.
- All motion respects `prefers-reduced-motion` through Motion's `useReducedMotion`.

## Components

Announcement bar · sticky shrinking header · full-screen search · mobile menu ·
hero collage · trust bar · marquee · ritual triptych · product card with quick add ·
pillar index · editorial quote band · interactive ritual finder · testimonial ·
journal teaser · newsletter · footer · cart drawer · product gallery · accordions.

## Pages

`/` home · `/shop` collection with filters and sort · `/product/[slug]` ·
`/about` · `/journal` · `/contact` · `/cart` · custom 404.

## Accessibility & performance

Semantic landmarks, labelled controls, visible focus rings, AA contrast for body
and small text, reduced-motion support, `next/image` for every asset, local fonts via
`next/font`, and no animation library beyond Motion.
