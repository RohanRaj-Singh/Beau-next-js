'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';

import { ArrowRight, Sparkle } from '@/components/ui/Icons';
import { RevealLines } from '@/components/ui/RevealLines';
import { EASE } from '@/lib/motion';
import type { BeauProduct } from '@/lib/types';

const HERO_IDS = [790, 762, 555];

function Ring() {
  return (
    <div className="absolute -left-2 bottom-[4%] z-20 hidden h-24 w-24 items-center justify-center rounded-full border border-gold/40 bg-bone/70 backdrop-blur-sm sm:flex lg:h-28 lg:w-28">
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden>
        <defs>
          <path id="ring-path" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text className="fill-gold-deep font-sans text-[8px] uppercase tracking-[0.24em]">
          <textPath href="#ring-path">
            BEAU · NATURAL CARE · SKIN FIRST · BEAU · NATURAL CARE ·
          </textPath>
        </text>
      </svg>
      <Sparkle className="h-5 w-5 text-gold-deep" />
    </div>
  );
}

export function Hero({ products }: { products: BeauProduct[] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yMain = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const yLeft = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const yRight = useTransform(scrollYProgress, [0, 1], [0, 70]);

  const featured = HERO_IDS.map((id) => products.find((product) => product.id === id)).filter(
    (product): product is BeauProduct => Boolean(product),
  );

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 70% at 78% 32%, rgba(233,219,199,0.65), transparent 70%), radial-gradient(45% 50% at 10% 85%, rgba(234,217,207,0.35), transparent 70%)',
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute -right-24 top-24 hidden h-[34rem] w-[34rem] rounded-full border border-gold/20 lg:block" aria-hidden />

      <div className="shell relative grid items-center gap-12 pb-14 pt-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:pb-20 lg:pt-14">
        <div className="relative z-10">
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="flex items-center gap-4"
          >
            <span className="h-px w-10 bg-gold" aria-hidden />
            <p className="eyebrow text-gold-deep">Beau Natural Care</p>
          </motion.div>

          <h1 className="mt-6 text-display-xl">
            <RevealLines
              lines={[
                'Feel the',
                <>
                  <em className="text-gold">natural</em> beauty.
                </>,
              ]}
            />
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
            className="mt-7 max-w-sm text-sm leading-relaxed text-taupe sm:text-base"
          >
            Skin-centric rituals for real life. Botanical care, considered formulas and the kind
            of glow that looks like you.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
            className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"
          >
            <Link href="/shop" className="btn-solid group">
              Shop the collection
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link href="/#ritual-finder" className="btn-ghost">
              Find your ritual <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-10 text-[0.6rem] uppercase tracking-wide text-taupe/80"
          >
            Dermatologically tested · Natural care · Quiet luxury
          </motion.p>
        </div>

        <div className="relative mx-auto h-[26rem] w-full max-w-[30rem] sm:h-[32rem] lg:h-[38rem] lg:max-w-none">
          <div className="absolute right-0 top-6 h-[86%] w-[64%] arch bg-gradient-to-b from-champagne/70 to-blush/40" aria-hidden />
          <div className="absolute left-[2%] top-[18%] h-40 w-40 rounded-full border border-gold/25 sm:h-56 sm:w-56" aria-hidden />

          {featured[0] && (
            <motion.div
              style={reduce ? undefined : { y: yMain }}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
              className="absolute left-[3%] top-[8%] z-10 w-[48%]"
            >
              <div className="arch relative aspect-[4/5] overflow-hidden bg-champagne/40 shadow-[0_30px_60px_-30px_rgba(42,32,24,0.35)]">
                <Image
                  src={featured[0].images[0]}
                  alt={featured[0].name}
                  fill
                  preload
                  sizes="(max-width: 1024px) 45vw, 22vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-center text-[0.55rem] uppercase tracking-wide text-taupe">
                {featured[0].name}
              </p>
            </motion.div>
          )}

          {featured[1] && (
            <motion.div
              style={reduce ? undefined : { y: yLeft }}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
              className="absolute right-[1%] top-0 z-10 w-[37%]"
            >
              <div className="arch relative aspect-[3/4] overflow-hidden bg-champagne/40 shadow-[0_24px_50px_-30px_rgba(42,32,24,0.3)]">
                <Image
                  src={featured[1].images[0]}
                  alt={featured[1].name}
                  fill
                  sizes="(max-width: 1024px) 32vw, 16vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          )}

          {featured[2] && (
            <motion.div
              style={reduce ? undefined : { y: yRight }}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.45 }}
              className="absolute bottom-0 right-[8%] z-10 w-[42%]"
            >
              <div className="arch relative aspect-[3/4] overflow-hidden bg-champagne/40 shadow-[0_24px_50px_-30px_rgba(42,32,24,0.3)]">
                <Image
                  src={featured[2].images[0]}
                  alt={featured[2].name}
                  fill
                  sizes="(max-width: 1024px) 36vw, 18vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-center text-[0.55rem] uppercase tracking-wide text-taupe">
                {featured[2].name}
              </p>
            </motion.div>
          )}

          <Ring />
        </div>
      </div>
    </section>
  );
}

