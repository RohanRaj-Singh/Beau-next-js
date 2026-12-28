import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { AddToBag } from '@/components/product/AddToBag';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ProductReviews } from '@/components/product/ProductReviews';
import { Accordion } from '@/components/ui/Accordion';
import { ArrowRight, Flask, Return, Truck } from '@/components/ui/Icons';
import { Stars } from '@/components/ui/Stars';
import { PRODUCTS } from '@/data/catalog';
import { discountPercent, formatPrice } from '@/lib/utils';
import { getProduct, getProductReviewsResult, getRelatedProducts } from '@/lib/woo';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: 'Product not found' };

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: [product.images[0]],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const [related, reviewsResult] = await Promise.all([
    getRelatedProducts(slug, 4),
    getProductReviewsResult(product.id),
  ]);
  const reviews = reviewsResult.reviews;
  const reviewsUnavailable = reviewsResult.unavailable;

  const ratedReviews = reviews.filter((review) => review.rating > 0);
  const reviewsAverage =
    ratedReviews.length > 0
      ? ratedReviews.reduce((sum, review) => sum + review.rating, 0) / ratedReviews.length
      : 0;
  const averageRating =
    ratedReviews.length > 0 ? reviewsAverage : product.rating && product.rating > 0 ? product.rating : 0;
  const reviewCount =
    reviews.length > 0
      ? Math.max(reviews.length, product.reviewCount ?? 0)
      : product.reviewCount ?? 0;
  const off = discountPercent(product.price, product.regularPrice);

  return (
    <>
      <div className="shell border-b border-espresso/10 py-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[0.6rem] uppercase tracking-wide text-taupe">
          <Link href="/" className="hover:text-espresso">
            Home
          </Link>
          <span aria-hidden>/</span>
          <Link href="/shop" className="hover:text-espresso">
            Shop
          </Link>
          <span aria-hidden>/</span>
          <span className="truncate text-espresso">{product.name}</span>
        </nav>
      </div>

      <section className="shell py-10 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ProductGallery images={product.images} name={product.name} badge={product.badge} />
          </div>

          <div className="max-w-xl">
            <p className="eyebrow text-gold-deep">{product.category}</p>
            <h1 className="mt-3 text-display-md lg:text-[3.2rem]">{product.name}</h1>
            <p className="mt-3 font-display text-xl italic text-taupe">{product.subtitle}</p>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
              <Stars rating={averageRating} size={14} />
              <span className="text-[0.62rem] uppercase tracking-wide text-taupe">
                {reviewCount > 0
                  ? `${averageRating > 0 ? averageRating.toFixed(1) : '—'} · ${reviewCount} ${
                      reviewCount === 1 ? 'review' : 'reviews'
                    }`
                  : reviewsUnavailable
                    ? 'Reviews unavailable'
                    : 'No reviews yet'}
              </span>
              {!reviewsUnavailable && (
                <a
                  href="#reviews"
                  className="text-[0.62rem] uppercase tracking-wide text-gold-deep underline-offset-4 hover:underline"
                >
                  {reviewCount > 0 ? 'Read reviews' : 'Write a review'}
                </a>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-baseline gap-3">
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

            <p className="mt-6 text-sm leading-relaxed text-taupe sm:text-base">
              {product.shortDescription}
            </p>

            <AddToBag product={product} />

            <div className="mt-8 grid gap-3 border-t border-espresso/10 pt-6 text-[0.62rem] uppercase tracking-wide text-taupe sm:grid-cols-3">
              <span className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-gold-deep" /> Free over Rs 2,000
              </span>
              <span className="flex items-center gap-2">
                <Return className="h-4 w-4 text-gold-deep" /> 7-day returns
              </span>
              <span className="flex items-center gap-2">
                <Flask className="h-4 w-4 text-gold-deep" /> Derm tested
              </span>
            </div>

            <Accordion
              className="mt-8"
              items={[
                { title: 'The details', content: <p>{product.description}</p> },
                { title: 'How to use', content: <p>{product.howToUse}</p> },
                {
                  title: 'Shipping & returns',
                  content: (
                    <div className="space-y-2">
                      <p>Complimentary express shipping on orders over Rs 2,000.</p>
                      <p>Easy returns within 7 days of the purchase date.</p>
                    </div>
                  ),
                },
                {
                  title: 'Ingredients & full list',
                  content: (
                    <p>
                      The full ingredient list is printed on the carton. If you have sensitive
                      skin or a specific question, our team is happy to help —{' '}
                      <Link
                        href="/contact"
                        className="text-espresso underline underline-offset-4 hover:text-gold-deep"
                      >
                        talk to us
                      </Link>
                      .
                    </p>
                  ),
                },
              ]}
            />

            <div className="mt-8 flex flex-col gap-2 bg-champagne/40 px-5 py-4 text-[0.62rem] uppercase tracking-wide text-taupe sm:flex-row sm:items-center sm:justify-between">
              <span>Secure checkout · Cash on delivery available</span>
              <a
                href="#reviews"
                className="flex items-center gap-2 text-espresso hover:text-gold-deep"
              >
                {reviewCount > 0 ? 'Read reviews' : 'Write a review'}{' '}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <ProductReviews
        productId={product.id}
        productName={product.name}
        reviews={reviews}
        averageRating={averageRating}
        reviewCount={reviewCount}
        unavailable={reviewsUnavailable}
      />

      <section className="border-t border-espresso/10 bg-cream/60 py-16 lg:py-24">
        <div className="shell">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Complete the ritual</p>
              <h2 className="mt-3 text-display-sm sm:text-display-md">You may also like</h2>
            </div>
            <Link href="/shop" className="btn-ghost hidden shrink-0 sm:inline-flex">
              Shop all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ProductGrid products={related} className="mt-10 lg:mt-14" />
        </div>
      </section>
    </>
  );
}
