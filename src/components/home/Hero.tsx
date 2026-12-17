'use client';

import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';

import { ArrowLeft, ArrowRight } from '@/components/ui/Icons';
import { RevealLines } from '@/components/ui/RevealLines';
import { EASE } from '@/lib/motion';
import { findSerum } from '@/lib/products';
import type { BeauProduct } from '@/lib/types';

export type HeroSlideKey = 'serum' | 'night' | 'cleanse';

export interface HeroCampaign {
  serum: { desktop: string | null; mobile: string | null };
  night: { desktop: string | null; mobile: string | null };
  cleanse: { desktop: string | null; mobile: string | null };
}

interface Slide {
  key: HeroSlideKey;
  eyebrow: string;
  lines: ReactNode[];
  copy: string;
  cta: string;
  href: string;
}

const AUTOPLAY_MS = 7000;

/** Slides 02 and 03 stay in the codebase but are switched off until their art exists. */
const ENABLED_SLIDES: HeroSlideKey[] = ['serum'];

export function Hero({
  products,
  campaign,
}: {
  products: BeauProduct[];
  campaign: HeroCampaign;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const serum = findSerum(products);
  const night = products.find((product) => product.id === 555);
  const wash = products.find((product) => product.id === 553);

  const allSlides: Slide[] = [
    {
      key: 'serum',
      eyebrow: 'Just launched · Advanced Peptide Serum',
      lines: ['Introducing', <>the new <em className="text-gold">serum.</em></>],
      copy: 'The recently launched Advanced Peptide Serum: a weightless concentrate for skin that looks firmer, clearer and quietly luminous.',
      cta: 'Shop the serum',
      href: serum ? `/product/${serum.slug}` : '/shop',
    },
    {
      key: 'night',
      eyebrow: 'The evening ritual · Overnight Cream',
      lines: ['Let the night', <>do the <em className="text-gold">work.</em></>],
      copy: 'Deep hydration while you sleep, so morning feels softer, smoother and more like you.',
      cta: 'Shop the night cream',
      href: night ? `/product/${night.slug}` : '/shop',
    },
    {
      key: 'cleanse',
      eyebrow: 'The clean start · Clarity Revive Face Wash',
      lines: ['Begin with', <>a clean <em className="text-gold">slate.</em></>],
      copy: 'A deep clean that lifts the day away without stripping what your skin needs.',
      cta: 'Shop the face wash',
      href: wash ? `/product/${wash.slug}` : '/shop',
    },
  ];

  const slides = allSlides.filter((item) => ENABLED_SLIDES.includes(item.key));
  const slide = slides[index] ?? slides[0];

  useEffect(() => {
    if (slides.length < 2 || paused || reduce) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, reduce, slides.length]);

  const go = (direction: number) => {
    setIndex((current) => (current + direction + slides.length) % slides.length);
  };

  if (!slide) return null;

  return (
    <section
      className="relative isolate overflow-hidden"
      aria-roledescription={slides.length > 1 ? 'carousel' : undefined}
      aria-label="BEAU campaign"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(event) => {
        if (slides.length < 2) return;
        if (event.key === 'ArrowLeft') go(-1);
        if (event.key === 'ArrowRight') go(1);
      }}
    >
      {/* Mobile: image above the copy, no overlap */}
      <div className="relative aspect-[4/5] w-full overflow-hidden lg:hidden" aria-hidden>
        {campaign[slide.key].mobile && (
          <Image
            src={campaign[slide.key].mobile as string}
            alt=""
            fill
            sizes="100vw"
            preload
            className="object-cover object-[50%_20%]"
          />
        )}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-bone to-transparent" />
      </div>

      {/* Desktop: full-bleed campaign background */}
      <div className="absolute inset-0 -z-10 hidden lg:block" aria-hidden>
        {campaign[slide.key].desktop && (
          <Image
            src={campaign[slide.key].desktop as string}
            alt=""
            fill
            sizes="100vw"
            preload
            className="object-cover object-[50%_35%]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-bone via-bone/65 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-bone/75 via-transparent to-transparent" />
      </div>

      <div className="pointer-events-none absolute -right-24 top-24 hidden h-[34rem] w-[34rem] rounded-full border border-gold/20 lg:block" aria-hidden />

      <div className="shell relative flex flex-col gap-10 pb-12 pt-6 lg:min-h-[44rem] lg:justify-center lg:gap-0 lg:py-24">
        <div className="max-w-xl" aria-live="polite">
          <motion.div
            key={slide.key}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-gold" aria-hidden />
              <p className="eyebrow text-gold-deep">{slide.eyebrow}</p>
            </div>

            <h1 className="mt-6 text-display-xl">
              <RevealLines lines={slide.lines} />
            </h1>

            <p className="mt-7 max-w-sm text-sm leading-relaxed text-taupe sm:text-base">
              {slide.copy}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href={slide.href} className="btn-solid group">
                {slide.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
              <Link href="/shop" className="btn-ghost">
                All products <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 flex flex-col gap-6 lg:mt-20 lg:flex-row lg:items-end lg:justify-between">
          <p className="text-[0.6rem] uppercase tracking-wide text-taupe/80">
            Dermatologically tested · Free express shipping over Rs 2,000
          </p>

          {slides.length > 1 && (
            <div className="flex items-center justify-between gap-6 lg:justify-end">
              <div className="flex items-center gap-3">
                {slides.map((item, slideIndex) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setIndex(slideIndex)}
                    aria-label={`Go to slide ${slideIndex + 1}: ${item.eyebrow}`}
                    aria-current={slideIndex === index}
                    className="group flex items-center gap-2 py-2"
                  >
                    <span
                      className={`text-[0.6rem] tracking-wide transition-colors ${
                        slideIndex === index ? 'text-espresso' : 'text-taupe/50 group-hover:text-taupe'
                      }`}
                    >
                      0{slideIndex + 1}
                    </span>
                    <span
                      className={`h-px transition-all duration-500 ${
                        slideIndex === index ? 'w-10 bg-espresso' : 'w-4 bg-espresso/20'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso/20 text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso/20 text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
