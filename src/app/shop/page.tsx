import type { Metadata } from 'next';

import { CampaignBanner } from '@/components/home/CampaignBanner';
import { ShopBrowser } from '@/components/shop/ShopBrowser';
import { getProducts } from '@/lib/woo';

export const metadata: Metadata = {
  title: 'The collection',
  description: 'Shop BEAU Natural Care serums, cleansers, moisturisers and body care.',
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const [{ category }, products] = await Promise.all([searchParams, getProducts()]);

  return (
    <>
      <header className="shell pb-10 pt-12 lg:pb-14 lg:pt-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Shop</p>
            <h1 className="mt-4 text-display-lg">
              The <em className="text-gold">collection</em>
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-taupe sm:text-base">
              Eight considered formulas for cleanse, treat and nourish. Made for real skin, real
              mornings and the ritual in between.
            </p>
          </div>
          <p className="hidden max-w-[12rem] text-right text-[0.6rem] uppercase leading-relaxed tracking-wide text-taupe sm:block">
            Free express shipping
            <br />
            over Rs 2,000
          </p>
        </div>
      </header>

      <ShopBrowser products={products} initialCategory={category} />

      <CampaignBanner
        reverse
        image="/beau/editorial/mood-05.jpeg"
        imageAlt="BEAU skincare editorial"
        eyebrow="Not sure where to start?"
        title={
          <>
            One question.
            <br />
            <em className="text-gold">Two products.</em>
          </>
        }
        copy="Tell us what your skin is asking for and we will pair a ritual that works beautifully together."
        href="/#ritual-finder"
        cta="Find your ritual"
      />
    </>
  );
}
