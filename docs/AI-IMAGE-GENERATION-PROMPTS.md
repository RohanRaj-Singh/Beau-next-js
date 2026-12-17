# BEAU — AI Image Generation Prompt Pack

_Version 1.0 · 18 December 2026 · Companion to `docs/VISUAL-ASSET-AUDIT.md`_

A copy-paste workflow for producing the missing BEAU campaign photography with
ChatGPT Image Generation, Midjourney, Firefly, Flux or any comparable model.
Each asset is self-contained: upload the listed references, paste the prompt,
paste the negative prompt, generate, export, save under the exact filename.

> No images were generated for this document. The website is already wired to
> receive the files: until a file exists at its path, the component renders an
> existing BEAU asset or its own gradient (see `src/lib/campaign.ts`).

---

## 0. How to use this pack

1. Pick an asset from the index (§2). Start with the P1 assets.
2. Open its section (§4) and upload **all** reference images listed under **B**.
3. Copy the **main prompt (D)** and the **negative prompt (F)**.
4. Set the aspect ratio in your tool, then generate at the stated dimensions
   (or the closest supported size).
5. Inspect at 100%: face, hands, product silhouette, label. Regenerate rather
   than asking for a repair if the product is wrong.
6. Export WebP and save it under the exact filename in **H**.
7. Tick it off in the manifest (§7). Nothing else needs to change in the code.

Generation tips that save credits:

- Generate one asset per conversation so the references stay clean.
- Put the reference images **before** the prompt in the message.
- Ask for the final photograph only, not a mock-up with text.
- Keep the same model casting language across all assets (it is repeated in
  every prompt) so the campaign feels like one brand.
- If a product label comes out wrong, regenerate with the instruction “keep the
  label blank and clean” rather than accepting invented text.

---

## 1. Shared art direction

### Brand

BEAU Natural Care is a Pakistani skincare house: clean, skin-centric beauty with
a warm, quiet-luxury point of view. Packaging is amber/dark glass with black caps
and minimal labels. The website is ivory, champagne and espresso, set in
Cormorant Garamond and Jost. The photography should feel like an international
beauty campaign shot for a small, tasteful house.

### The BEAU muse

- Adult South Asian woman, 26–32 years old, not a teenager.
- Warm medium-brown skin with visible, realistic texture: pores, fine lines,
  a soft natural sheen. Healthy, not airbrushed into plastic.
- Dark brown hair, usually pulled back or loose in a soft low bun.
- Minimal editorial makeup: brushed brows, balm on the lips, no heavy contour.
- Calm, self-possessed expression. Serene, never seductive, never surprised.
- Fully clothed and elegant: ivory silk, cream linen, a soft robe.

### Palette

| Role | Colour |
|---|---|
| Canvas | Ivory `#F7F1E6`, cream `#FBF7EF` |
| Warm mid-tones | Champagne `#E9DBC7`, sand `#D9C6AC`, blush `#EAD9CF` |
| Metal | Antique gold `#B08A4F` |
| Ink | Espresso `#2A2018` |
| Skin/accents | Warm brown skin, amber glass, near-black caps |

No cold grey, no neon, no saturated pink-magenta, no teal.

### Light

One large diffused key light, 45° high and slightly to the side, soft fill, long
warm shadow. Window light on an overcast morning. Never hard flash, never a ring
light, never HDR.

### Camera

Medium format look, 85–100mm equivalent for portraits, 50mm for interiors,
f/2–f/2.8, gentle falloff, natural depth of field, subtle 400-speed film grain.
Sharp on the eyes and the product, never sharpened into crunchiness.

### Product truth

Use the uploaded BEAU packshots as the **only** source for packaging. Preserve
container shape, proportion, cap, glass colour and label placement. Do not invent
product names, do not render the BEAU logo on the bottle unless it is legible in
the reference, and if a label cannot be reproduced exactly, leave the label clean
and blank rather than writing gibberish.

---

## 2. Reference library

All paths exist in this repository.

| Ref | File | What it is | Use it for |
|---|---|---|---|
| P-SERUM-1 | `public/beau/products/advanced-peptide-serum-01.jpg` | Serum bottle packshot | Serums, hero, new arrival |
| P-SERUM-2 | `public/beau/products/advanced-peptide-serum-02.jpg` | Serum gallery shot | Secondary product truth |
| P-CREAM | `public/beau/products/luxury-face-cream-01.png` | Face cream jar | Hero, Nourish |
| P-NIGHT | `public/beau/products/night-cream-01.png` | Night cream jar | Hero, Nourish |
| P-WASH | `public/beau/products/face-wash-01.png` | Face wash bottle | Cleanse |
| P-SOAP | `public/beau/products/essence-soap-01.png` | Essence soap | Optional Cleanse |
| P-LOTION | `public/beau/products/body-lotion-01.jpg` | Body lotion | Optional |
| B-WORD | `public/beau/brand/wordmark.png` | Script wordmark | Brand truth (never bake into photos unless intentional) |
| B-CREST | `public/beau/brand/crest.png` | Gilt crest | Brand mood |
| D-HOME | `screenshots/home-desktop.png` | Current homepage | Layout/safe-area reference |
| D-MOBILE | `screenshots/home-mobile.png` | Current mobile homepage | Mobile safe-area reference |
| M-INSPO | `beau-assets/inspiration.jpg` | Supplied luxury reference | Mood only (do not copy its brand) |

**Do not upload the Aurelia reference as a product reference.** It is mood only.

---

## 3. Asset index

| Asset ID | Asset | Priority | Filename | Code slot |
|---|---|---|---|---|
| HERO-01 | Homepage hero model, desktop | P1 | `hero-model-desktop-v2.webp` | `CAMPAIGN_IMAGES.heroDesktop` |
| HERO-02 | Homepage hero model, mobile | P1 | `hero-model-mobile-v2.webp` | `CAMPAIGN_IMAGES.heroMobile` |
| SERUM-01 | New serum campaign portrait | P1 | `serum-campaign.webp` | `CAMPAIGN_IMAGES.serumCampaign` |
| SERUM-02 | New serum lifestyle strip | P2 | `serum-lifestyle.webp` | `CAMPAIGN_IMAGES.serumLifestyle` |
| CAT-01 | Cleanse category banner | P2 | `category-cleanse.webp` | `CAMPAIGN_IMAGES.categoryCleanse` |
| CAT-02 | Treat category banner | P2 | `category-treat.webp` | `CAMPAIGN_IMAGES.categoryTreat` |
| CAT-03 | Nourish category banner | P2 | `category-nourish.webp` | `CAMPAIGN_IMAGES.categoryNourish` |

All files live in `public/beau/campaign/`.

---

## 4. Asset specifications

# HERO-01 · Homepage hero model, desktop

> **Hero update:** the homepage hero is now a three-slide carousel (the new serum,
> the evening ritual, the clean start) with full-bleed backgrounds. This section
> describes slide 01 desktop; HERO-02 describes slide 01 mobile. Slides 02 and 03
> use the same dimensions and rules with their own product and story. Temporary
> per-slide reference folders and prompt files live in `tmp/hero-carousel/` while
> the images are being produced.

### A. Asset identification

| | |
|---|---|
| Asset ID | HERO-01 |
| Name | Homepage hero model backdrop, desktop |
| Website location | Homepage hero, full-bleed background behind the headline |
| Purpose | A full-width campaign backdrop that keeps the hero typography and CTAs readable over it |
| Priority | P1 |
| Target component | `src/components/home/Hero.tsx` — full-bleed background layer |

### B. Reference images

Upload, in this order:

1. **Product truth:** `public/beau/products/advanced-peptide-serum-01.jpg`
2. **Secondary product truth:** `public/beau/products/luxury-face-cream-01.png`
3. **Brand reference:** `public/beau/brand/crest.png`
4. **Layout reference:** `screenshots/home-desktop.png`
5. **Mood reference:** `beau-assets/inspiration.jpg`

The product packshots are included so the model's grooming and the amber/cream
palette match the real products. No product is shown in this image (the UI layers
the real bottles in front), so the packshots must **not** be redrawn into the scene.

### C. Generation specifications

| Property | Specification |
|---|---|
| Asset name | BEAU hero muse, desktop |
| Usage | Homepage hero backdrop |
| Desktop dimensions | 2560 × 1280 px |
| Mobile dimensions | N/A (see HERO-02) |
| Desktop aspect ratio | 2:1 |
| Mobile aspect ratio | N/A |
| File format | WebP (quality 85), sRGB |
| Composition | Wide landscape. Model on the right third, looking toward the left. The left 45% is calm, softly lit negative space for the headline. Lower third simple so the product collage can sit over it. |
| Focal point | The eyes, in the central horizontal band, on the right third. |
| Background | Warm champagne studio sweep, softly graded, no props. |
| Safe area | Keep the face inside the central 55% vertically (tall screens crop top and bottom) and the left 45% free of detail. |

### D. Main AI image generation prompt

> Create a premium, wide-format beauty advertising photograph for the skincare
> brand BEAU Natural Care, designed as a full-width website hero. An adult South
> Asian woman in her late twenties with warm medium-brown skin, realistic skin
> texture (visible pores, fine lines, a natural dewy sheen, no airbrushing), dark
> brown hair in a soft low bun, minimal editorial makeup and a calm,
> self-possessed expression. She stands on the right third of the frame, turned
> three-quarters toward the camera, one hand resting lightly at her jaw, eyes
> open and serene. She wears an ivory silk blouse, fully covered and elegant.
> Background: a seamless warm champagne studio sweep, softly graded from cream
> behind her to a deeper champagne at the right edge, no props. One large
> diffused key light from the upper left, gentle fill, long warm shadow, soft
> overcast-window quality. Medium format beauty photography, 85mm lens, f/2.8,
> shallow depth of field, sharp eyes, subtle 400-speed film grain. Palette
> strictly warm: ivory, champagne, sand, blush, antique gold, espresso accents.
> Horizontal 2:1 landscape composition, 2560 × 1280 px. Leave the left 45% of
> the frame as calm, softly lit negative space for website headline text. Keep
> her face in the central horizontal band so tall screens can crop top and bottom
> safely. Keep the lower third uncluttered for an overlapping product collage.
> No text, no logos, no product in her hand. High-end commercial skincare
> campaign, believable and human.

### E. Reference image instructions

- **Product references** set packaging colours and the amber/cream palette. They
  are not to be drawn in this image.
- **Crest reference** sets the gilt/ivory mood; do not copy the crest into the photo.
- **Layout reference** defines the full-width hero and its safe zones; the image
  is rendered full-bleed behind CSS gradient scrims.
- **Mood reference** is for elegance and spacing only. Do not use its typography,
  its products or its brand.

### F. Negative prompt

> distorted face, asymmetrical eyes, extra fingers, deformed hand, plastic skin,
> waxy skin, heavy retouching, cartoon, anime, CGI, 3D render, illustration,
> oversaturated colours, orange skin, cool grey lighting, harsh flash, ring light,
> HDR, busy background, clutter, props, text, lettering, logo, watermark, product
> bottle in hand, duplicated face, cropped forehead, teenager, child, nudity,
> lingerie, seductive expression, laughing, surprised expression, low resolution,
> blurry eyes, motion blur

### G. Mobile prompt

N/A — mobile has its own independently art-directed asset, HERO-02.

### H. Expected output filename

`public/beau/campaign/hero-model-desktop-v2.webp`

### I. Integration instructions

- Constant: `src/data/campaign-assets.ts` → `CAMPAIGN_IMAGES.heroDesktop`.
- Resolved in `src/app/page.tsx` → `heroCampaign.desktop` via `campaignImage()`.
- Rendered in `src/components/home/Hero.tsx` as the full-bleed background layer
  with `fill`, `object-cover`, `hidden lg:block`, `sizes="100vw"` inside an
  `absolute inset-0 -z-10` wrapper.
- A `bg-gradient-to-r from-bone via-bone/80 to-bone/10` scrim keeps the headline
  readable; a bottom bone gradient softens the product collage.
- Keep the face on the right third and the left half quiet; the headline occupies
  the left column.

---

# HERO-02 · Homepage hero model, mobile

### A. Asset identification

| | |
|---|---|
| Asset ID | HERO-02 |
| Name | Homepage hero model backdrop, mobile |
| Website location | Homepage hero, full-bleed background on phones |
| Purpose | A dedicated portrait that keeps the hero readable and beautiful on a phone |
| Priority | P1 |
| Target component | `src/components/home/Hero.tsx` — full-bleed background layer, `lg:hidden` |

### B. Reference images

1. **Product truth:** `public/beau/products/advanced-peptide-serum-01.jpg`
2. **Brand reference:** `public/beau/brand/crest.png`
3. **Layout reference:** `screenshots/home-mobile.png`
4. **Mood reference:** `beau-assets/inspiration.jpg`

### C. Generation specifications

| Property | Specification |
|---|---|
| Asset name | BEAU hero muse, mobile |
| Usage | Homepage hero backdrop on phones |
| Desktop dimensions | N/A |
| Mobile dimensions | 1000 × 1600 px |
| Desktop aspect ratio | N/A |
| Mobile aspect ratio | 5:8 |
| File format | WebP (quality 85), sRGB |
| Composition | Tighter portrait, head and shoulders. Face in the top 40%, hand at the jaw, lower half soft champagne. |
| Focal point | Eyes, in the upper centre. |
| Background | Plain champagne, no props. |
| Safe area | Face within the central 70% width; keep the lower half soft and uncluttered under the headline. |

### D. Main AI image generation prompt

> Create a premium beauty advertising photograph for BEAU Natural Care, made
> specifically for a phone screen. A serene adult South Asian woman in her late
> twenties, warm medium-brown skin, realistic texture, dewy but natural
> complexion, dark hair in a low bun, minimal editorial makeup, calm gaze toward
> the camera. She rests one hand lightly along her jaw, as if she has just
> finished applying skincare, wearing an ivory linen robe, fully covered and
> elegant. Background: a soft champagne-to-cream gradient studio wall. Large
> diffused window light from the left, warm and gentle, with a soft shadow on the
> right. Medium format portrait, 85mm, f/2.2, shallow depth of field, film grain.
> Warm ivory, champagne, blush and antique-gold palette, espresso accents.
> Vertical 5:8 portrait composition, 1000 × 1600 px. Tight head-and-shoulders
> framing: face in the top 40%, soft uncluttered space below the chin. No product
> in hand, no text, no logo. Believable human skin, elegant and quiet.

### E. Reference image instructions

Same hierarchy as HERO-01: product packshots for palette only (not to be drawn),
crest for mood, the mobile screenshot for the crop, the inspiration image for
elegance. Do not copy the inspiration brand's serif or its product bottles.

### F. Negative prompt

> distorted face, asymmetrical eyes, extra fingers, deformed hand, plastic skin,
> heavy retouching, cartoon, CGI, 3D render, oversaturated, orange skin, cold grey
> light, harsh flash, cluttered background, props, text, lettering, logo,
> watermark, product bottle in hand, cropped head, teenager, child, nudity,
> lingerie, seductive pose, low resolution, blurry eyes

### G. Mobile prompt

This asset **is** the mobile prompt. It is not a crop of HERO-01.

### H. Expected output filename

`public/beau/campaign/hero-model-mobile-v2.webp`

### I. Integration instructions

- `CAMPAIGN_IMAGES.heroMobile` → `heroCampaign.mobile` in `src/app/page.tsx`.
- Rendered in `Hero.tsx` as the full-bleed background with `fill`, `object-cover`,
  `lg:hidden`, `sizes="100vw"`, under a bone scrim.
- If HERO-02 is missing but HERO-01 exists, the page deliberately falls back to
  the desktop image on mobile (`campaignImage(heroMobile) ?? campaignImage(heroDesktop)`).

---

# SERUM-01 · New serum campaign portrait

### A. Asset identification

| | |
|---|---|
| Asset ID | SERUM-01 |
| Name | Advanced Peptide Serum campaign portrait |
| Website location | Homepage “Just arrived” section, main image |
| Purpose | Give the new serum a premium campaign visual distinct from its packshot |
| Priority | P1 |
| Target component | `src/components/home/NewArrival.tsx` |

### B. Reference images

1. **Product truth (mandatory):** `public/beau/products/advanced-peptide-serum-01.jpg`
2. **Secondary product truth:** `public/beau/products/advanced-peptide-serum-02.jpg`
3. **Brand reference:** `public/beau/brand/wordmark.png`
4. **Mood reference:** `beau-assets/inspiration.jpg`

### C. Generation specifications

| Property | Specification |
|---|---|
| Asset name | BEAU serum campaign |
| Usage | New-arrival module, main portrait |
| Desktop dimensions | 1600 × 2000 px |
| Mobile dimensions | Same file, object-cover |
| Desktop aspect ratio | 4:5 |
| Mobile aspect ratio | 4:5 |
| File format | WebP (quality 85), sRGB |
| Composition | Model on the right two-thirds, bottle held near the chin on the left-centre, soft champagne ground. |
| Focal point | The bottle and the model's eyes, both in the upper 55%. |
| Background | Warm ivory seamless with a soft blush gradient at the edges. |
| Safe area | Bottom-left kept calm: a cream caption gradient sits there. Keep label and face away from the outer 8%. |

### D. Main AI image generation prompt

> Create a luxury skincare campaign photograph for BEAU Natural Care featuring
> the Advanced Peptide Serum. An adult South Asian woman in her late twenties,
> warm medium-brown skin with authentic texture, dewy natural makeup, dark hair in
> a low bun, wearing a champagne silk camisole layered under an ivory blouse, calm
> and confident. She holds a small amber-glass serum bottle with a black dropper
> cap close to her cheek, presenting it toward the camera; her other hand rests
> at her collarbone. Use the uploaded BEAU serum packshot as the exact packaging
> reference: same bottle silhouette, same amber glass, same black cap, same label
> position. Preserve the packaging faithfully; if the label cannot be reproduced
> crisply, keep the label clean and blank rather than inventing text. Background:
> warm ivory studio sweep with a faint blush glow. Soft diffused key light from
> the left, gentle fill, warm shadow. Beauty editorial photography, medium format,
> 85mm, f/2.8, sharp focus on the bottle and eyes, subtle film grain. Palette:
> ivory, champagne, blush, amber, antique gold, espresso. Vertical 4:5 composition,
> 1600 × 2000 px. Model on the right, product at the upper-left of her face, clean
> negative space in the lower-left for a caption. Fully clothed, elegant, no text,
> no watermark, no invented label copy.

### E. Reference image instructions

- **Serum packshot is the single source of packaging truth.** Preserve bottle
  shape, cap, glass colour, label size and placement. Do not change the product
  name, do not add a second bottle.
- **Wordmark reference** is for brand mood only; do not stamp it onto the image.
- **Inspiration reference** is for composition and luxury feel only.

### F. Negative prompt

> wrong bottle, different packaging, invented label, misspelled label, fake logo,
> two bottles, giant product, product duplicate, distorted hands, extra fingers,
> long fingers, deformed face, asymmetrical eyes, plastic skin, heavy airbrushing,
> cartoon, CGI, 3D render, oversaturated, orange skin, cold grey light, harsh
> flash, text, lettering, watermark, logo overlay, busy background, props, nudity,
> lingerie, seductive expression, teenager, child, low resolution, blurry product

### G. Mobile prompt

N/A — the 4:5 asset is used at both breakpoints; the mobile module stacks and the
image keeps its 4:5 frame. Keep the face and bottle central for the narrow view.

### H. Expected output filename

`public/beau/campaign/serum-campaign.webp`

### I. Integration instructions

- `CAMPAIGN_IMAGES.serumCampaign` in `src/data/campaign-assets.ts`.
- In `NewArrival.tsx`: `campaignImage(CAMPAIGN_IMAGES.serumCampaign, product.images[0])`.
- Rendered with `fill`, `object-cover`, `sizes="(max-width: 1024px) 100vw, 50vw"`.
- A bottom gradient and the product name sit over the lower part of the image;
  keep that area simple.

---

# SERUM-02 · New serum lifestyle strip

### A. Asset identification

| | |
|---|---|
| Asset ID | SERUM-02 |
| Name | Serum ritual lifestyle strip |
| Website location | Homepage “Just arrived”, under the copy |
| Purpose | Show the serum in a human, in-use context without repeating the packshot |
| Priority | P2 |
| Target component | `src/components/home/NewArrival.tsx` |

### B. Reference images

1. **Product truth:** `public/beau/products/advanced-peptide-serum-01.jpg`
2. **Secondary:** `public/beau/products/advanced-peptide-serum-02.jpg`
3. **Mood:** `beau-assets/inspiration.jpg`

### C. Generation specifications

| Property | Specification |
|---|---|
| Asset name | BEAU serum lifestyle |
| Usage | New-arrival module, landscape strip |
| Desktop dimensions | 1600 × 900 px |
| Mobile dimensions | Same file, object-cover |
| Desktop aspect ratio | 16:9 |
| Mobile aspect ratio | 16:9 |
| File format | WebP (quality 85), sRGB |
| Composition | Cropped hands and forearms at a cream vanity, dropper above the palm, bottle standing, soft linen. No full face. |
| Focal point | The dropper and the open palm, centred. |
| Background | Cream plaster wall, warm morning light, a fold of ivory linen. |
| Safe area | Caption pill sits bottom-left; keep that corner quiet. |

### D. Main AI image generation prompt

> Create a warm, intimate skincare ritual photograph for BEAU Natural Care. A
> close crop of an adult South Asian woman's hands and forearms at a cream stone
> vanity; she wears a soft ivory linen robe. One hand holds the black dropper of a
> small amber-glass serum bottle above the open palm of the other. The bottle
> stands beside her wrist on the vanity. Use the uploaded BEAU serum packshot as
> the packaging reference: exact bottle silhouette, amber glass, black cap, same
> label placement; keep the label clean if it cannot be rendered accurately.
> Background: warm cream plaster, a folded ivory linen cloth, a single dried
> botanical stem out of focus. Soft morning window light from the right, long
> gentle shadows. Editorial still-life with human presence, medium format, 50mm,
> f/2.8, shallow depth of field, fine film grain. Palette: cream, champagne,
> sand, amber, espresso. Horizontal 16:9 composition, 1600 × 900 px. Hands
> anatomically correct, five fingers, natural nails with a clean neutral manicure.
> No face, no text, no logo, no invented label.

### E. Reference image instructions

- **Serum packshot** is packaging truth; do not restyle the bottle.
- Hands must belong to an adult; no jewellery beyond maybe one thin gold band.
- The inspiration image is mood only.

### F. Negative prompt

> extra fingers, missing fingers, fused fingers, deformed hands, two left hands,
> long alien fingers, wrong bottle, invented label, fake text, duplicate bottle,
> face, eye, cropped face fragment, clutter, dirty vanity, plastic skin, cartoon,
> CGI, 3D render, oversaturated, cold grey light, harsh flash, text, letters,
> watermark, logo, low resolution, blurry product, motion blur

### G. Mobile prompt

N/A — the 16:9 strip is intentionally cinematic and is displayed at the same
ratio on mobile inside the stacked module.

### H. Expected output filename

`public/beau/campaign/serum-lifestyle.webp`

### I. Integration instructions

- `CAMPAIGN_IMAGES.serumLifestyle`.
- `NewArrival.tsx`: `campaignImage(CAMPAIGN_IMAGES.serumLifestyle, product.images[1] ?? product.images[0])`.
- Rendered at `aspect-[16/9]`, `max-w-md`, `object-cover`, with a small caption
  pill at the bottom-left.

---

# CAT-01 · Cleanse category banner

### A. Asset identification

| | |
|---|---|
| Asset ID | CAT-01 |
| Name | Cleanse category banner |
| Website location | Homepage triptych, first card |
| Purpose | Replace a packshot used as category art with a ritual image |
| Priority | P2 |
| Target component | `src/components/home/CategoryTriptych.tsx` (Cleanse) |

### B. Reference images

1. **Product truth:** `public/beau/products/face-wash-01.png`
2. **Brand reference:** `public/beau/brand/crest.png`
3. **Mood:** `beau-assets/inspiration.jpg`

### C. Generation specifications

| Property | Specification |
|---|---|
| Asset name | BEAU cleanse ritual |
| Usage | Cleanse category card |
| Desktop dimensions | 1200 × 1600 px |
| Mobile dimensions | Same file |
| Desktop aspect ratio | 3:4 |
| Mobile aspect ratio | 3:4 |
| File format | WebP (quality 85), sRGB |
| Composition | Model at a basin, water in hands, face wash bottle on the ledge, head and shoulders. |
| Focal point | Face and water, upper half. |
| Background | Warm ivory bathroom, blurred; no clutter. |
| Safe area | Bottom third dark gradient over it: keep it simple. |

### D. Main AI image generation prompt

> Create a premium skincare ritual photograph for BEAU Natural Care's Cleanse category. An adult South Asian woman in her late twenties with warm medium-brown skin and real texture, hair pulled back, minimal makeup, wearing an ivory linen robe. She leans over a cream stone basin, eyes closed, cupping clear water to her face, a soft smile of relief. A BEAU face wash bottle stands on the ledge in the foreground, using the uploaded packshot as exact packaging truth: same bottle, cap, label position and colours; keep the label clean and blank if it cannot be reproduced crisply. Background: warm ivory plaster bathroom, a folded cream towel, a faint green botanical out of focus. Soft diffused morning light, warm shadows, no clutter. Medium format, 85mm, f/2.8, film grain. Palette: ivory, champagne, sage, espresso. Vertical 3:4 composition, 1200 × 1600 px. Head and shoulders in the upper two-thirds, water frozen mid-splash but natural. No text, no logo, no invented label.

### E. Reference image instructions

- **Face wash packshot** is packaging truth: shape, cap, label.
- Keep the bathroom generic and warm; do not invent a BEAU-branded basin or towel.
- No extra products on the ledge.

### F. Negative prompt

> distorted face, asymmetrical eyes, extra fingers, deformed hands, plastic skin, heavy retouching, cartoon, CGI, 3D render, oversaturated, orange skin, cold grey light, harsh flash, cluttered bathroom, many bottles, text, lettering, logo, watermark, wrong bottle, invented label, nudity, lingerie, teenager, child, blurry, low resolution

### G. Mobile prompt

N/A — 3:4 is the mobile ratio too.

### H. Expected output filename

`public/beau/campaign/category-cleanse.webp`

### I. Integration instructions

- `CAMPAIGN_IMAGES.categoryCleanse`.
- `CategoryTriptych.tsx`: `campaignImage(ritual.campaign, ritual.fallback)`, fallback
  `public/beau/products/face-wash-01.png`.
- Rendered with `fill`, `object-cover`, `sizes="(max-width: 640px) 100vw, 33vw"`.

---

# CAT-02 · Treat category banner

### A. Asset identification

| | |
|---|---|
| Asset ID | CAT-02 |
| Name | Treat category banner |
| Website location | Homepage triptych, second card |
| Purpose | Category art for the serum/treatment ritual |
| Priority | P2 |
| Target component | `src/components/home/CategoryTriptych.tsx` (Treat) |

### B. Reference images

1. **Product truth:** `public/beau/products/advanced-peptide-serum-01.jpg`
2. **Brand reference:** `public/beau/brand/crest.png`
3. **Mood:** `beau-assets/inspiration.jpg`

### C. Generation specifications

| Property | Specification |
|---|---|
| Asset name | BEAU treat ritual |
| Usage | Treat category card |
| Desktop dimensions | 1200 × 1600 px |
| Mobile dimensions | Same file |
| Desktop aspect ratio | 3:4 |
| Mobile aspect ratio | 3:4 |
| File format | WebP (quality 85), sRGB |
| Composition | Close head-and-shoulders, pipette at the cheek, bottle lower foreground. |
| Focal point | Cheek and dropper, upper half. |
| Background | Blush/champagne seamless. |
| Safe area | Bottom third plain for the gradient label. |

### D. Main AI image generation prompt

> Create a premium skincare treatment photograph for BEAU Natural Care's Treat category. An adult South Asian woman in her late twenties with warm medium-brown skin, realistic pores and a luminous natural complexion, hair in a low bun, minimal makeup, ivory silk blouse. Her head tilts slightly back, eyes half-closed, as she touches the glass dropper of a BEAU serum to her cheek, a single clear drop suspended. The amber serum bottle with a black cap stands in the lower foreground, faithful to the uploaded packshot: same silhouette, glass colour, cap and label position; leave the label clean rather than writing anything. Background: soft blush-champagne seamless studio. Warm diffused light from the upper left, delicate shadow. Beauty editorial, medium format, 100mm macro, f/2.8, film grain. Palette: champagne, blush, amber, ivory, espresso. Vertical 3:4, 1200 × 1600 px. Face and dropper in the upper half, calm space below. No text, no logo, no invented packaging.

### E. Reference image instructions

- **Serum packshot** is packaging truth. One bottle only.
- Do not render a second dropper or a floating bottle.
- Inspiration is mood only.

### F. Negative prompt

> distorted face, asymmetrical eyes, extra fingers, deformed hands, wrong bottle, invented label, fake text, duplicate product, floating bottle, plastic skin, heavy retouching, cartoon, CGI, 3D render, oversaturated, orange skin, cold light, harsh flash, text, logo, watermark, clutter, nudity, lingerie, teenager, child, blurry, low resolution

### G. Mobile prompt

N/A.

### H. Expected output filename

`public/beau/campaign/category-treat.webp`

### I. Integration instructions

- `CAMPAIGN_IMAGES.categoryTreat`.
- Fallback in `CategoryTriptych.tsx`: `public/beau/products/advanced-peptide-serum-01.jpg`.

---

# CAT-03 · Nourish category banner

### A. Asset identification

| | |
|---|---|
| Asset ID | CAT-03 |
| Name | Nourish category banner |
| Website location | Homepage triptych, third card |
| Purpose | Category art for the moisturising ritual |
| Priority | P2 |
| Target component | `src/components/home/CategoryTriptych.tsx` (Nourish) |

### B. Reference images

1. **Product truth:** `public/beau/products/night-cream-01.png`
2. **Secondary:** `public/beau/products/luxury-face-cream-01.png`
3. **Brand reference:** `public/beau/brand/crest.png`
4. **Mood:** `beau-assets/inspiration.jpg`

### C. Generation specifications

| Property | Specification |
|---|---|
| Asset name | BEAU nourish ritual |
| Usage | Nourish category card |
| Desktop dimensions | 1200 × 1600 px |
| Mobile dimensions | Same file |
| Desktop aspect ratio | 3:4 |
| Mobile aspect ratio | 3:4 |
| File format | WebP (quality 85), sRGB |
| Composition | Evening portrait, cream on the cheek, jar on a ledge in the foreground. |
| Focal point | Face and cream, upper half. |
| Background | Warm cocoa/cream gradient, intimate evening. |
| Safe area | Bottom third calm for the label gradient. |

### D. Main AI image generation prompt

> Create a premium evening skincare photograph for BEAU Natural Care's Nourish category. An adult South Asian woman in her late twenties, warm medium-brown skin with visible natural texture, bare shoulders wrapped in a soft cream robe, hair loose. She closes her eyes and presses a small dot of rich white cream into her cheek with one fingertip, a serene end-of-day expression. A BEAU cream jar sits on a cream stone ledge in the foreground, faithful to the uploaded packshot: same jar, lid, label placement; keep the label clean if it cannot be reproduced. Background: warm gradient from soft cocoa at the edges to cream behind her, like the last light of the day. Soft directional lamp light, warm shadows, no harsh highlights. Editorial beauty photography, medium format, 85mm, f/2.8, film grain. Palette: cream, champagne, cocoa, blush, antique gold. Vertical 3:4, 1200 × 1600 px. Face and hand in the upper half, quiet space below. No text, no logo, no invented label.

### E. Reference image instructions

- **Cream packshots** are packaging truth; choose one jar and keep it accurate.
- Robe is elegant and fully covering; no lingerie.
- Warm evening mood, not a bedroom scene.

### F. Negative prompt

> distorted face, asymmetrical eyes, extra fingers, deformed hands, wrong jar, invented label, fake text, duplicate product, plastic skin, heavy retouching, cartoon, CGI, 3D render, oversaturated, orange skin, cold light, harsh flash, text, logo, watermark, clutter, bed, nudity, lingerie, seductive pose, teenager, child, blurry, low resolution

### G. Mobile prompt

N/A.

### H. Expected output filename

`public/beau/campaign/category-nourish.webp`

### I. Integration instructions

- `CAMPAIGN_IMAGES.categoryNourish`.
- Fallback in `CategoryTriptych.tsx`: `public/beau/products/night-cream-01.png`.

---

## 5. Shared negative prompt library

Use the per-asset negative prompt above. If your tool accepts only one list,
paste this and keep the asset-specific lines too:

> text, lettering, words, logo overlay, watermark, signature, fake label,
> misspelled label, wrong packaging, duplicated product, extra product, distorted
> face, asymmetrical eyes, crossed eyes, extra fingers, missing fingers, fused
> fingers, deformed hands, long alien fingers, plastic skin, waxy skin, heavy
> airbrushing, porcelain doll, cartoon, anime, illustration, CGI, 3D render,
> video-game look, oversaturated, orange skin, cool grey light, green tint, harsh
> flash, ring light, HDR, busy background, clutter, unrelated props, nudity,
> lingerie, seductive expression, teenager, child, low resolution, blurry face,
> blurry product, motion blur

---

## 6. Export and quality workflow

1. Generate at the largest size your tool supports in the specified ratio.
2. Inspect at 100%: eyes, fingers, product silhouette, label, neckline.
3. Reject if the product is wrong, even if the face is beautiful. Credits are
   cheaper than a wrong bottle on a brand site.
4. Export sRGB WebP, quality 82–88, no sharpening beyond what the tool produced.
5. Recommended final sizes are the ones in each spec table. You may downscale,
   never upscale.
6. Name the file exactly as specified and place it in `public/beau/campaign/`.
7. Restart the dev server (or rebuild) so the server-side file check sees it.
8. Open the page at 1440 px and 390 px and check the crop.

---

## 7. Integration map

| Asset | File | Constant | Component | Fallback until generated |
|---|---|---|---|---|
| HERO-01 | `hero-model-desktop-v2.webp` | `heroDesktop` | `Hero.tsx` full-bleed background (desktop) | Champagne/blush gradient |
| HERO-02 | `hero-model-mobile-v2.webp` | `heroMobile` | `Hero.tsx` full-bleed background (mobile) | HERO-01 if present, else gradient |
| SERUM-01 | `serum-campaign.webp` | `serumCampaign` | `NewArrival.tsx` main image | `advanced-peptide-serum-01.jpg` |
| SERUM-02 | `serum-lifestyle.webp` | `serumLifestyle` | `NewArrival.tsx` strip | `advanced-peptide-serum-02.jpg` |
| CAT-01 | `category-cleanse.webp` | `categoryCleanse` | `CategoryTriptych.tsx` Cleanse | `face-wash-01.png` |
| CAT-02 | `category-treat.webp` | `categoryTreat` | `CategoryTriptych.tsx` Treat | `advanced-peptide-serum-01.jpg` |
| CAT-03 | `category-nourish.webp` | `categoryNourish` | `CategoryTriptych.tsx` Nourish | `night-cream-01.png` |

The resolution happens on the server in `src/lib/campaign.ts` (`campaignImage`),
so adding a file is enough: no component edits.

---

## 8. Asset manifest and checklist

| Asset ID | Filename | Dimensions | Ratio | Reference images | Priority | Generated | Reviewed | Integrated |
|---|---|---|---|---|---|---|---|---|
| HERO-01 | `hero-model-desktop-v2.webp` | 2560×1280 | 2:1 | Serum, cream, crest, home screenshot, inspiration | P1 | ☐ | ☐ | ☐ |
| HERO-02 | `hero-model-mobile-v2.webp` | 1000×1600 | 5:8 | Serum, crest, mobile screenshot, inspiration | P1 | ☐ | ☐ | ☐ |
| SERUM-01 | `serum-campaign.webp` | 1600×2000 | 4:5 | Serum ×2, wordmark, inspiration | P1 | ☐ | ☐ | ☐ |
| SERUM-02 | `serum-lifestyle.webp` | 1600×900 | 16:9 | Serum ×2, inspiration | P2 | ☐ | ☐ | ☐ |
| CAT-01 | `category-cleanse.webp` | 1200×1600 | 3:4 | Face wash, crest, inspiration | P2 | ☐ | ☐ | ☐ |
| CAT-02 | `category-treat.webp` | 1200×1600 | 3:4 | Serum, crest, inspiration | P2 | ☐ | ☐ | ☐ |
| CAT-03 | `category-nourish.webp` | 1200×1600 | 3:4 | Night cream, face cream, crest, inspiration | P2 | ☐ | ☐ | ☐ |

### Acceptance checklist (per asset)

- [ ] Correct aspect ratio and at least the specified dimensions.
- [ ] Adult model, natural skin texture, believable hands.
- [ ] Product silhouette and cap match the reference.
- [ ] No invented or misspelled text on the packaging.
- [ ] No extra products, fingers or faces.
- [ ] Face and product inside the safe area at 1440 px and 390 px.
- [ ] Warm palette (no grey/cold cast).
- [ ] Saved under the exact filename in `public/beau/campaign/`.
- [ ] Page checked on desktop and mobile.
