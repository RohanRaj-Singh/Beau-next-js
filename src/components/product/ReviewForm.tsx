'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState, type FormEvent } from 'react';

import { ArrowRight, Check, Star } from '@/components/ui/Icons';
import { cn } from '@/lib/utils';

const labelClass = 'block text-[0.6rem] uppercase tracking-wide text-taupe';

interface ReviewFormProps {
  productId: number;
  productName: string;
}

export function ReviewForm({ productId, productName }: ReviewFormProps) {
  const reduce = useReducedMotion();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const activeStars = hover || rating;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setError(null);

    if (rating < 1) {
      setError('Please choose a star rating.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, rating, name, email, content }),
      });
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) {
        throw new Error(data?.error ?? 'We could not send your review right now.');
      }
      setSent(true);
    } catch (caught) {
      const message =
        caught instanceof Error &&
        caught.message &&
        !/fetch|network/i.test(caught.message)
          ? caught.message
          : 'We could not reach our review desk. Please try again.';
      setError(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div
          key="sent"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex min-h-[16rem] flex-col items-start justify-center"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-espresso text-cream">
            <Check className="h-4 w-4" />
          </span>
          <p className="mt-5 font-display text-2xl">Thank you.</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-taupe">
            Your note on {productName} is with our team and will appear here once it is
            approved.
          </p>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setRating(0);
              setContent('');
              setError(null);
            }}
            className="btn-ghost mt-6"
          >
            Write another
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          exit={reduce ? undefined : { opacity: 0 }}
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <fieldset>
            <legend className={labelClass}>Your rating</legend>
            <div className="mt-2 flex gap-1" onMouseLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map((value) => (
                <label
                  key={value}
                  className="cursor-pointer rounded-sm p-0.5 focus-within:outline focus-within:outline-1 focus-within:outline-offset-2 focus-within:outline-gold"
                  onMouseEnter={() => setHover(value)}
                >
                  <input
                    type="radio"
                    name="rating"
                    value={value}
                    checked={rating === value}
                    onChange={() => setRating(value)}
                    className="sr-only"
                  />
                  <Star
                    className={cn(
                      'h-6 w-6 transition-colors duration-200',
                      value <= activeStars ? 'text-gold' : 'text-espresso/15',
                    )}
                  />
                  <span className="sr-only">
                    {value} star{value === 1 ? '' : 's'}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`review-name-${productId}`} className={labelClass}>
                Name
              </label>
              <input
                id={`review-name-${productId}`}
                name="name"
                required
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="field"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor={`review-email-${productId}`} className={labelClass}>
                Email
              </label>
              <input
                id={`review-email-${productId}`}
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="field"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor={`review-content-${productId}`} className={labelClass}>
              Your review
            </label>
            <textarea
              id={`review-content-${productId}`}
              name="content"
              required
              rows={4}
              minLength={5}
              maxLength={2000}
              value={content}
              onChange={(event) => setContent(event.target.value)}
              className="field resize-none"
              placeholder={`How did ${productName} feel?`}
            />
          </div>

          {error && (
            <p
              role="alert"
              className="border border-[#a64b3c]/30 bg-[#a64b3c]/5 px-4 py-3 text-xs leading-relaxed text-[#7a2e22]"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-solid disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? (
              'Sending review…'
            ) : (
              <>
                Send your review <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
          <p className="text-[0.6rem] leading-relaxed text-taupe/70">
            Your email is never published. Reviews are shared with our team and published after
            approval.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
