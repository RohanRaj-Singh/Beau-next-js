import Image from 'next/image';
import Link from 'next/link';

import { ArrowUpRight } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CAMPAIGN_IMAGES } from '@/data/campaign-assets';
import { campaignImage } from '@/lib/campaign';

const rituals = [
  {
    title: 'Cleanse',
    note: 'A clean, quiet start',
    campaign: CAMPAIGN_IMAGES.categoryCleanse,
    fallback: '/beau/products/face-wash-01.png',
    href: '/shop?category=Cleansers',
    offset: '',
  },
  {
    title: 'Treat',
    note: 'Concentrated care',
    campaign: CAMPAIGN_IMAGES.categoryTreat,
    fallback: '/beau/products/advanced-peptide-serum-01.jpg',
    href: '/shop?category=Serums',
    offset: 'lg:mt-14',
  },
  {
    title: 'Nourish',
    note: 'Seal it in',
    campaign: CAMPAIGN_IMAGES.categoryNourish,
    fallback: '/beau/products/night-cream-01.png',
    href: '/shop?category=Moisturisers',
    offset: '',
  },
];

export function CategoryTriptych() {
  return (
    <section id="rituals" className="shell scroll-mt-24 py-20 lg:py-28">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="The rituals"
          title={
            <>
              Rise and shine,
              <br />
              <em className="text-gold">slowly.</em>
            </>
          }
        />
        <Link href="/shop" className="btn-ghost shrink-0 pb-1">
          Shop all rituals <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-3 lg:mt-8 lg:gap-7">
        {rituals.map((ritual, index) => {
          const image = campaignImage(ritual.campaign, ritual.fallback);
          return (
            <Reveal key={ritual.title} delay={index * 0.08} className={ritual.offset}>
              <Link href={ritual.href} className="group block">
                <div className="product-frame aspect-[3/4] overflow-hidden">
                  {image && (
                    <Image
                      src={image}
                      alt={`${ritual.title} ritual`}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[1.5s] ease-silk group-hover:scale-[1.04]"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-espresso/0 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-cream sm:p-6">
                    <div>
                      <p className="text-[0.55rem] uppercase tracking-luxe text-cream/70">
                        0{index + 1} · {ritual.note}
                      </p>
                      <p className="mt-1 font-display text-3xl">{ritual.title}</p>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/40 transition-all duration-500 group-hover:bg-cream group-hover:text-espresso">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
