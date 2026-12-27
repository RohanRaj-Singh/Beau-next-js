import type { BeauProduct, JournalEntry } from '@/lib/types';

/**
 * Editorial catalogue for the BEAU storefront.
 *
 * Product names, prices, descriptions and imagery are taken from beau.pk
 * (WooCommerce Store API + product pages). Copy is lightly edited for the
 * storefront while staying faithful to the original product claims.
 */
export const PRODUCTS: BeauProduct[] = [
  {
    id: 792,
    slug: 'skin-clarity-collection',
    name: 'Skin Clarity Collection',
    subtitle: 'Cleanse · treat · renew',
    price: 3499,
    regularPrice: 4000,
    currency: 'PKR',
    category: 'Sets',
    badge: 'Set',
    shortDescription:
      'The complete ritual, together: Clarity Revive Face Wash, Advanced Peptide Serum and Overnight Cream in one considered set.',
    description:
      'Three steps, one clear ritual. Begin with Clarity Revive Face Wash to lift the day away, follow with Advanced Peptide Serum to brighten and smooth, then seal it all in with Overnight Cream while you sleep. Made for skin working on clarity, tone and hydration — and for anyone who would rather decide once and glow.',
    howToUse:
      'Evening: cleanse with the face wash, pat dry, press two to three drops of serum into skin, then finish with a layer of overnight cream. In the morning, cleanse and follow with serum and SPF.',
    images: ['/beau/products/skin-clarity-collection-01.jpg'],
    href: 'https://api.beau.pk/product/beau-skin-clarity-collection/',
    purchasable: true,
    external: false,
  },
  {
    id: 790,
    slug: 'advanced-peptide-serum',
    name: 'Advanced Peptide Serum',
    subtitle: 'Firming · brightening · clarifying',
    price: 1999,
    regularPrice: 2250,
    currency: 'PKR',
    category: 'Serums',
    badge: 'New',
    shortDescription:
      'A weightless peptide concentrate for skin that looks firmer, clearer and quietly luminous.',
    description:
      'A silky, fast-absorbing serum made to help brighten the look of uneven tone, soften the appearance of pigmentation and leave skin feeling clear and comfortable. The kind of quiet daily luxury that layers beautifully under cream.',
    howToUse:
      'After cleansing, press two to three drops into damp skin, morning and evening. Follow with moisturiser. Finish with SPF in the morning.',
    images: [
      '/beau/products/advanced-peptide-serum-01.jpg',
      '/beau/products/advanced-peptide-serum-02.jpg',
    ],
    href: 'https://beau.pk/product/product-8/',
    purchasable: false,
    external: true,
  },
  {
    id: 784,
    slug: 'body-lotion',
    name: 'Body Lotion',
    subtitle: 'Softness · comfort · everyday',
    price: 699,
    regularPrice: 800,
    currency: 'PKR',
    category: 'Body',
    shortDescription: 'A whipped daily lotion that melts in, leaving skin soft, supple and cared for.',
    description:
      'A light, generous lotion for the whole body. It moisturises and softens skin without heaviness, making it the easiest part of the ritual: warm hands, slow circles, done.',
    howToUse:
      'Smooth over clean, dry skin after bathing, paying extra attention to elbows, knees and heels. Reapply whenever skin feels thirsty.',
    images: ['/beau/products/body-lotion-01.jpg'],
    href: 'https://beau.pk/product/product-7/',
    purchasable: false,
    external: true,
  },
  {
    id: 778,
    slug: 'whitening-anti-aging-soap',
    name: 'Whitening & Anti-Aging Soap',
    subtitle: 'Smooth · tighten · refresh',
    price: 699,
    regularPrice: 800,
    currency: 'PKR',
    category: 'Cleansers',
    shortDescription:
      'A creamy cleansing bar that leaves skin feeling clean, smooth and refreshed.',
    description:
      'A softening cleansing bar made to help reduce the look of wrinkles and leave skin feeling tighter, cleaner and more comfortable after every wash.',
    howToUse:
      'Lather between wet hands and massage over the face in gentle circles. Rinse with lukewarm water and pat dry. Use morning and evening.',
    images: [
      '/beau/products/whitening-soap-01.jpg',
      '/beau/products/whitening-soap-02.jpg',
    ],
    href: 'https://beau.pk/product/product-6/',
    purchasable: false,
    external: true,
  },
  {
    id: 762,
    slug: 'luxury-face-cream',
    name: 'Luxury Face Cream',
    subtitle: 'Hydrate · brighten · even',
    price: 699,
    regularPrice: 800,
    currency: 'PKR',
    category: 'Moisturisers',
    shortDescription:
      'A rich yet airy cream for lasting hydration and a more even-looking glow.',
    description:
      'The everyday cream that does the quiet work: hydrating skin, enhancing its natural glow and helping to fade the look of pigmentation over time.',
    howToUse:
      'Warm a small amount between fingertips and press into clean skin morning and night, sweeping upward and outward. In the morning, follow with SPF.',
    images: [
      '/beau/products/luxury-face-cream-01.png',
      '/beau/products/luxury-face-cream-02.png',
    ],
    href: 'https://beau.pk/product/product-5/',
    purchasable: false,
    external: true,
  },
  {
    id: 671,
    slug: 'overnight-cream-and-facewash',
    name: 'Overnight Cream & Facewash',
    subtitle: 'The evening duo',
    price: 2299,
    regularPrice: 2500,
    currency: 'PKR',
    category: 'Sets',
    badge: 'Set',
    shortDescription:
      'The evening ritual, paired: a gentle wash to begin, an overnight cream to seal in moisture while you sleep.',
    description:
      'A two-step ritual for the end of the day. Wash away the city, then let the overnight cream sink in while you sleep, waking to skin that looks brighter, calmer and cared for.',
    howToUse:
      'Evening only. Cleanse with the face wash, pat dry, then apply the overnight cream to face and neck. Let it work until morning.',
    images: [
      '/beau/products/overnight-duo-01.jpg',
      '/beau/products/overnight-duo-02.jpg',
      '/beau/products/overnight-duo-03.jpg',
      '/beau/products/overnight-duo-04.png',
      '/beau/products/cleanser-kit-01.png',
    ],
    href: 'https://beau.pk/product/product-4/',
    purchasable: false,
    external: true,
  },
  {
    id: 620,
    slug: 'essence-soap',
    name: 'Essence Soap',
    subtitle: 'Clarify · balance · cleanse',
    price: 699,
    regularPrice: 800,
    currency: 'PKR',
    category: 'Cleansers',
    shortDescription:
      'A clarifying bar made for oilier skin, helping lift excess shine without stripping.',
    description:
      'Made for skin that runs oily, this essence bar helps clear the look of breakouts while enhancing a brighter, more balanced complexion. Clean without the squeak.',
    howToUse:
      'Work into a lather, massage over damp skin and rinse thoroughly. Start once daily if skin is sensitive.',
    images: ['/beau/products/essence-soap-01.png', '/beau/products/essence-soap-02.png'],
    href: 'https://beau.pk/product/product-3/',
    purchasable: true,
    external: false,
  },
  {
    id: 555,
    slug: 'overnight-cream',
    name: 'Overnight Cream',
    subtitle: 'Deep hydration · regeneration',
    price: 1399,
    regularPrice: 1500,
    currency: 'PKR',
    category: 'Moisturisers',
    shortDescription:
      'A night cream that works while you sleep: deeply hydrating, helping skin look smoother and more rested by morning.',
    description:
      'Wake up to skin that looks radiant and rested. This collagen-boosting night cream is made to deeply hydrate, support the look of repair and leave skin feeling smoother, softer and more elastic by morning. For dry, dehydrated skin and the first signs of ageing.',
    howToUse:
      'Cleanse thoroughly, apply a small amount evenly, massage in gentle circles and leave overnight. Use as the last step of your evening ritual.',
    images: [
      '/beau/products/night-cream-01.png',
      '/beau/products/night-cream-02.jpg',
      '/beau/products/night-cream-03.png',
      '/beau/products/night-cream-04.png',
    ],
    href: 'https://beau.pk/product/product-2/',
    purchasable: true,
    external: false,
  },
  {
    id: 553,
    slug: 'clarity-revive-face-wash',
    name: 'Clarity Revive Face Wash',
    subtitle: 'Deep cleansing · hydration',
    price: 899,
    regularPrice: 1000,
    currency: 'PKR',
    category: 'Cleansers',
    shortDescription:
      'A deep-cleansing wash that lifts dirt, oil and impurities while keeping skin comfortable.',
    description:
      'Refresh your skin with a gentle-but-thorough cleanse. This face wash removes dirt, oil and daily buildup without stripping natural moisture, leaving skin soft, clean and revived. Suitable for daily use and all skin types, including oily and combination skin.',
    howToUse:
      'Wet your face, apply a small amount, massage gently and rinse thoroughly. Use morning and evening.',
    images: ['/beau/products/face-wash-01.png', '/beau/products/face-wash-02.jpg'],
    href: 'https://beau.pk/product/product/',
    purchasable: true,
    external: false,
  },
];

export const CATEGORIES = ['All', 'Serums', 'Cleansers', 'Moisturisers', 'Body', 'Sets'] as const;

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    slug: 'the-ritual-of-slowing-down',
    title: 'The ritual of slowing down',
    excerpt:
      'Why the most luxurious thing you can do for your skin is pay attention. A case for fewer, better steps.',
    category: 'Ritual',
    readTime: '4 min read',
    image: '/beau/editorial/mood-02.jpeg',
    date: 'December 2026',
    sections: [
      {
        text: 'The most luxurious thing you can do for your skin is not another step. It is attention. A few unhurried minutes, morning and evening, with products you understand and enjoy using.',
      },
      {
        heading: 'Why fewer steps feel better',
        text: 'When a shelf is crowded, every routine becomes a negotiation. A short ritual — cleanse, treat, seal — is easier to repeat, and consistency is what skin responds to. Three considered formulas will always outperform ten half-used ones.',
      },
      {
        heading: 'A ritual you can keep',
        text: 'Start with warm water and clean hands. Take your time massaging your cleanser in, press your serum into damp skin and let your cream settle. Notice the texture, the scent, the quiet. That is the point.',
      },
      {
        heading: 'The long view',
        text: 'Skin changes slowly. The goal is not a new face by Friday; it is skin that feels comfortable, looks rested and is cared for every day. Slower rituals make that ordinary — and that is where real radiance lives.',
      },
    ],
  },
  {
    slug: 'a-night-cream-that-earns-its-place',
    title: 'A night cream that earns its place',
    excerpt:
      'Overnight hydration, explained without the noise: what to look for, what to skip and how to layer.',
    category: 'Ingredients',
    readTime: '5 min read',
    image: '/beau/editorial/mood-05.jpeg',
    date: 'November 2026',
    sections: [
      {
        text: 'Night is when skin does its quiet repair work. A good night cream supports that work: it holds moisture in, softens the surface and leaves skin feeling comfortable by morning.',
      },
      {
        heading: 'What to look for',
        text: 'Look for a cream that feels rich but absorbs without sitting on the surface. Ingredients that hydrate and support the skin barrier matter more than a long list of novelties — and the texture has to be one you actually want to wear every night.',
      },
      {
        heading: 'How to layer it',
        text: 'Cleanse thoroughly, then press your serum into slightly damp skin. Wait a moment, warm a small amount of cream between your fingertips and apply it to face and neck, sweeping upward and outward. That is the whole ritual.',
      },
      {
        heading: 'What to skip',
        text: 'More is not better at night. Skip the pile of overnight masks and unnecessary layers; one well-chosen night cream, used consistently, is enough. Let it work while you sleep.',
      },
    ],
  },
  {
    slug: 'skin-minimalism-not-deprivation',
    title: 'Skin minimalism, not deprivation',
    excerpt:
      'The BEAU approach to a shorter shelf: cleanse, treat, seal. Three steps that leave room for skin to be skin.',
    category: 'Philosophy',
    readTime: '3 min read',
    image: '/beau/editorial/still-01.jpg',
    date: 'November 2026',
    sections: [
      {
        text: 'Skin minimalism is often mistaken for deprivation: fewer products, less moisture, less care. The BEAU approach is the opposite. It is about choosing fewer, better formulas and using them fully.',
      },
      {
        heading: 'Cleanse. Treat. Seal.',
        text: 'Cleanse gently, without stripping. Treat with a serum that answers what your skin is asking for. Seal with a moisturiser or night cream that keeps everything comfortable. Three steps, each with a clear job.',
      },
      {
        heading: 'Room for skin to be skin',
        text: 'A shorter routine leaves room for your skin to do its own work. It also makes it easier to notice what actually helps and what simply adds noise. When everything has a reason to be there, results are easier to see.',
      },
      {
        heading: 'Where to start',
        text: 'If you are starting from scratch, begin with a gentle cleanser and a moisturiser that suits your skin, then add a serum once you know what you want to target. Build slowly. Keep what works.',
      },
    ],
  },
];

/**
 * The four ideas the BEAU range is built around. These mirror the benefits
 * stated on beau.pk (hydration, brightening, overnight care, deep cleansing)
 * rather than inventing an ingredient list the brand has not published.
 */
export const PILLARS = [
  {
    name: 'Hydration',
    note: 'Plump, comfortable skin',
    copy: 'Moisture first: creams and lotions made to sink in and keep skin feeling supple.',
  },
  {
    name: 'Radiance',
    note: 'A clearer-looking glow',
    copy: 'Brightening care for uneven tone and the look of pigmentation.',
  },
  {
    name: 'Renewal',
    note: 'Overnight repair',
    copy: 'Night formulas that do their quiet work while you sleep, so morning feels softer.',
  },
  {
    name: 'Clarity',
    note: 'A gentle deep clean',
    copy: 'Cleansers that lift oil and impurity without leaving skin tight or stripped.',
  },
];
