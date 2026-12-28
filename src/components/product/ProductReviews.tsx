import { Stars } from '@/components/ui/Stars';
import type { ProductReview } from '@/lib/types';

import { ReviewForm } from './ReviewForm';

interface ProductReviewsProps {
  productId: number;
  productName: string;
  reviews: ProductReview[];
  averageRating: number;
  reviewCount: number;
  unavailable?: boolean;
}

const DISTRIBUTION_STARS = [5, 4, 3, 2, 1];

function reviewDate(value: string): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function ProductReviews({
  productId,
  productName,
  reviews,
  averageRating,
  reviewCount,
  unavailable = false,
}: ProductReviewsProps) {
  const distribution = DISTRIBUTION_STARS.map((star) => ({
    star,
    count: reviews.filter((review) => Math.round(review.rating) === star).length,
  }));
  const distributionTotal = Math.max(1, reviews.length);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="scroll-mt-28 border-t border-espresso/10 py-16 lg:py-24"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Reviews</p>
            <h2 id="reviews-title" className="mt-3 text-display-sm sm:text-display-md">
              The <em className="text-gold">word</em>
            </h2>

            <div className="mt-6 flex items-end gap-4">
              <span className="font-display text-5xl leading-none">
                {averageRating > 0 ? averageRating.toFixed(1) : '—'}
              </span>
              <div className="pb-1">
                <Stars rating={averageRating} size={15} />
                <p className="mt-1 text-[0.62rem] uppercase tracking-wide text-taupe">
                  {reviewCount > 0
                    ? `${reviewCount} ${reviewCount === 1 ? 'review' : 'reviews'}`
                    : unavailable
                      ? 'Reviews unavailable'
                      : 'No reviews yet'}
                </p>
              </div>
            </div>

            {reviews.length > 0 && (
              <ul className="mt-8 space-y-2.5" aria-label="Rating distribution">
                {distribution.map(({ star, count }) => (
                  <li
                    key={star}
                    className="flex items-center gap-3 text-[0.6rem] uppercase tracking-wide text-taupe"
                  >
                    <span className="w-16 shrink-0 whitespace-nowrap">
                      {star} star{star === 1 ? '' : 's'}
                    </span>
                    <span className="h-px flex-1 bg-espresso/10">
                      <span
                        className="block h-px bg-gold"
                        style={{ width: `${(count / distributionTotal) * 100}%` }}
                      />
                    </span>
                    <span className="w-4 shrink-0 text-right">{count}</span>
                  </li>
                ))}
              </ul>
            )}

            <p className="mt-8 max-w-sm text-sm leading-relaxed text-taupe">
              {reviews.length > 0
                ? 'Honest notes from people who have made BEAU part of their ritual.'
                : unavailable
                  ? 'We could not reach the review desk just now. Please check back in a moment.'
                  : 'Every ritual starts somewhere. If you have tried this piece, we would love to hear how it felt.'}
            </p>
          </div>

          <div>
            {reviews.length > 0 ? (
              <ul className="divide-y divide-espresso/10 border-y border-espresso/10">
                {reviews.map((review, index) => (
                  <li key={`${review.id}-${index}`} className="py-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-champagne/60 font-display text-lg text-gold-deep"
                        >
                          {review.reviewer.charAt(0).toUpperCase()}
                        </span>
                        <div>
                          <p className="text-sm text-espresso">{review.reviewer}</p>
                          <div className="mt-0.5 flex items-center gap-2">
                            <Stars rating={review.rating} size={11} />
                            {review.verified && (
                              <span className="text-[0.55rem] uppercase tracking-wide text-gold-deep">
                                Verified buyer
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <time
                        className="text-[0.6rem] uppercase tracking-wide text-taupe/80"
                        dateTime={review.date}
                      >
                        {reviewDate(review.date)}
                      </time>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-taupe">{review.review}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex min-h-[15rem] flex-col items-center justify-center gap-2 bg-champagne/35 px-6 text-center">
                <Stars rating={0} size={17} />
                <p className="mt-2 font-display text-2xl">
                  {unavailable ? 'Reviews are resting.' : 'No reviews yet.'}
                </p>
                <p className="max-w-xs text-sm leading-relaxed text-taupe">
                  {unavailable
                    ? 'We could not reach the review desk just now. Please check back shortly.'
                    : 'Share your experience — the next person choosing their ritual will thank you.'}
                </p>
              </div>
            )}
          </div>
        </div>

        {!unavailable && (
        <div className="mt-14 border border-espresso/10 bg-cream p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.55fr_1fr] lg:gap-14">
            <div>
              <p className="eyebrow text-gold-deep">Share your ritual</p>
              <h3 className="mt-3 font-display text-3xl leading-tight">
                Write a <em className="text-gold">review</em>
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-taupe">
                Tried {productName}? Tell us how it felt. Reviews are shared with our team and
                published after approval.
              </p>
            </div>
            <ReviewForm productId={productId} productName={productName} />
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
