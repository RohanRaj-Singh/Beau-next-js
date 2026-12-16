import { Bestsellers } from '@/components/home/Bestsellers';
import { CampaignBanner } from '@/components/home/CampaignBanner';
import { CategoryTriptych } from '@/components/home/CategoryTriptych';
import { EditorialBand } from '@/components/home/EditorialBand';
import { Hero } from '@/components/home/Hero';
import { JournalTeaser } from '@/components/home/JournalTeaser';
import { MarqueeStrip } from '@/components/home/MarqueeStrip';
import { Newsletter } from '@/components/home/Newsletter';
import { RitualFinder } from '@/components/home/RitualFinder';
import { Standard } from '@/components/home/Standard';
import { Testimonial } from '@/components/home/Testimonial';
import { TrustBar } from '@/components/home/TrustBar';
import { getProducts } from '@/lib/woo';

export default async function HomePage() {
  const products = await getProducts();

  return (
    <>
      <Hero products={products} />
      <TrustBar />
      <MarqueeStrip />
      <CategoryTriptych />
      <Bestsellers products={products.slice(0, 4)} />
      <CampaignBanner
        image="/beau/editorial/mood-01.jpeg"
        imageAlt="BEAU skincare campaign"
        eyebrow="The campaign"
        title={
          <>
            Glow,
            <br />
            <em className="text-gold">unfiltered.</em>
          </>
        }
        copy="Quiet formulas for loud days. A considered edit for skin that wants to look like skin: hydrated, rested and entirely your own."
        href="/shop"
        cta="Shop the campaign"
        product={products[0]}
      />
      <Standard />
      <EditorialBand />
      <RitualFinder products={products} />
      <Testimonial />
      <JournalTeaser />
      <Newsletter />
    </>
  );
}
