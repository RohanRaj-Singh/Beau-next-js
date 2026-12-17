/**
 * Planned campaign assets. Files are generated separately and dropped into
 * `public/beau/campaign/`; the app resolves each one at request time and falls
 * back gracefully until it exists (see `src/lib/campaign.ts`).
 */
export const CAMPAIGN_IMAGES = {
  heroDesktop: '/beau/campaign/hero-model-desktop-v2.webp',
  heroMobile: '/beau/campaign/hero-model-mobile-v2.webp',
  heroSlide2Desktop: '/beau/campaign/hero-slide-2-desktop.webp',
  heroSlide2Mobile: '/beau/campaign/hero-slide-2-mobile.webp',
  heroSlide3Desktop: '/beau/campaign/hero-slide-3-desktop.webp',
  heroSlide3Mobile: '/beau/campaign/hero-slide-3-mobile.webp',
  serumCampaign: '/beau/campaign/serum-campaign.webp',
  serumLifestyle: '/beau/campaign/serum-lifestyle.webp',
  categoryCleanse: '/beau/campaign/category-cleanse.webp',
  categoryTreat: '/beau/campaign/category-treat.webp',
  categoryNourish: '/beau/campaign/category-nourish.webp',
} as const;

export type CampaignImageKey = keyof typeof CAMPAIGN_IMAGES;
