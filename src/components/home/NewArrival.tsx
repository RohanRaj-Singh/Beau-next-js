import Image from 'next/image';
import Link from 'next/link';

import { AddToBag } from '@/components/product/AddToBag';
import { ArrowRight } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { Stars } from '@/components/ui/Stars';
import { CAMPAIGN_IMAGES } from '@/data/campaign-assets';
import { campaignImage } from '@/lib/campaign';
import type { BeauProduct } from '@/lib/types';
import { discountPercent, formatPrice } from '@/lib/utils';

/**
 * Dedicated new-arrival feature for the newest serum. The product itself is
 * passed in from the WooCommerce-backed catalogue; only the imagery falls back
 * until the campaign photography exists.
 */
export function NewArrival({ product }: { product: BeauProduct }) {
  const campaign = campaignImage(CAMPAIGN_IMAGES.serumCampaign, product.images[0]);
  const lifestyle = campaignImage(
    CAMPAIGN_IMAGES.serumLifestyle,
    product.images[1] ?? product.images[0],
  );
  const off = discountPercent(product.price, product.regularPrice);

  return (
    <section
      aria-labelledby="new-arrival-title"
      className="relative overflow-hidden border-b border-espresso/10 bg-cream/60"
    >
      <span
        className="pointer-events-none absolute -right-6 top-6 select-none font-display text-[22vw] leading-none text-espresso/[0.035] lg:text-[13rem]"
        aria-hidden
      >
        New
      </span>

      <div className="shell relative grid gap-12 py-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 lg:py-24">
        <Reveal className="relative">
          <div className="product-frame relative aspect-[4/5] overflow-hidden">
            {campaign && (
              <Image
                src={campaign}
                alt={`${product.name} campaign`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            )}
            <span className="absolute left-4 top-4 bg-espresso px-3 py-1.5 text-[0.55rem] font-medium uppercase tracking-wide text-cream">
              New arrival
            </span>
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-espresso/35 to-transparent" />
            <p className="absolute bottom-5 left-5 max-w-[13rem] font-display text-2xl leading-tight text-cream">
              {product.name}
            </p>
          </div>

          <div className="absolute -bottom-6 -right-3 hidden w-28 bg-cream p-2 shadow-xl sm:block lg:-right-6 lg:w-32">
            <div className="relative aspect-square overflow-hidden bg-champagne/40">
              <Image
                src={product.images[0]}
                alt={`${product.name} packaging`}
                fill
                sizes="128px"
                className="object-cover"
              />
            </div>
            <p className="mt-2 truncate text-center text-[0.5rem] uppercase tracking-wide text-taupe">
              {formatPrice(product.price)}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow text-gold-deep">Just arrived</p>
          <h2 id="new-arrival-title" className="mt-4 text-display-md">
            The new <em className="text-gold">serum.</em>
          </h2>
          <p className="mt-3 font-display text-2xl text-espresso/80">{product.name}</p>

          {product.rating && product.rating > 0 ? (
            <div className="mt-3 flex items-center gap-2">
              <Stars rating={product.rating} size={13} />
              <span className="text-[0.62rem] uppercase tracking-wide text-taupe">
                {product.rating.toFixed(1)}
                {product.reviewCount
                  ? ` · ${product.reviewCount} ${product.reviewCount === 1 ? 'review' : 'reviews'}`
                  : ''}
              </span>
            </div>
          ) : null}

          <div className="mt-4 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-3xl">{formatPrice(product.price)}</span>
            {off > 0 && (
              <>
                <span className="text-sm text-taupe line-through">
                  {formatPrice(product.regularPrice)}
                </span>
                <span className="bg-gold/15 px-2 py-1 text-[0.55rem] uppercase tracking-wide text-gold-deep">
                  Save {off}%
                </span>
              </>
            )}
          </div>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-taupe">
            {product.shortDescription}
          </p>

          <AddToBag product={product} />

          <Link href={`/product/${product.slug}`} className="btn-ghost mt-6">
            Explore the serum <ArrowRight className="h-4 w-4" />
          </Link>

          {lifestyle && (
            <div className="relative mt-8 aspect-[16/9] max-w-md overflow-hidden bg-champagne/30">
              <Image
                src={lifestyle}
                alt={`${product.name} lifestyle`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <p className="absolute bottom-3 left-3 bg-bone/90 px-3 py-1.5 text-[0.5rem] uppercase tracking-wide text-taupe">
                The ritual, in the wild
              </p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
