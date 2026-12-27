'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

import { ArrowRight, Plus } from '@/components/ui/Icons';
import { useCart } from '@/lib/cart';
import { EASE } from '@/lib/motion';
import type { BeauProduct } from '@/lib/types';
import { formatPrice } from '@/lib/utils';

const CONCERNS = [
  { key: 'dullness', label: 'Dullness', note: 'For a clearer, brighter look', ids: [790, 553] },
  { key: 'dryness', label: 'Dryness', note: 'For deep, lasting hydration', ids: [555, 784] },
  { key: 'breakouts', label: 'Breakouts', note: 'For oily, congested skin', ids: [620, 553] },
  { key: 'fine-lines', label: 'Fine lines', note: 'For firmness and smoothness', ids: [762, 790] },
];

export function RitualFinder({ products }: { products: BeauProduct[] }) {
  const [active, setActive] = useState(0);
  const add = useCart((state) => state.add);
  const reduce = useReducedMotion();
  const concern = CONCERNS[active];
  const picks = concern.ids
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is BeauProduct => Boolean(product));

  return (
    <section id="ritual-finder" className="shell scroll-mt-24 py-20 lg:py-28">
      <div className="bg-espresso px-6 py-12 text-cream sm:px-10 lg:px-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <p className="eyebrow text-gold">Find your match</p>
            <h2 className="mt-4 text-display-md text-cream">
              Your ritual,
              <br />
              in <em className="text-gold">one question.</em>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/55">
              Tell us what your skin is asking for. We&apos;ll pair two BEAU essentials that work
              beautifully together.
            </p>

            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Skin concern">
              {CONCERNS.map((item, index) => (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active === index}
                  onClick={() => setActive(index)}
                  className={`border px-4 py-2.5 text-[0.65rem] uppercase tracking-wide transition-colors duration-500 ${
                    active === index
                      ? 'border-cream bg-cream text-espresso'
                      : 'border-cream/25 text-cream/70 hover:border-cream/60 hover:text-cream'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <p className="mt-6 text-[0.6rem] uppercase tracking-wide text-cream/35">
              A starting point, not a prescription.
            </p>
          </div>

          <div aria-live="polite">
            <p className="text-[0.6rem] uppercase tracking-wide text-cream/45">{concern.note}</p>
            <AnimatePresence mode="wait">
              <motion.div
                key={concern.key}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="mt-4 grid grid-cols-2 gap-4"
              >
                {picks.map((product) => (
                  <div key={product.id} className="group">
                    <div className="relative aspect-[3/4] overflow-hidden bg-champagne/20">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 1024px) 40vw, 18vw"
                        className="object-cover transition-transform duration-1000 ease-silk group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 font-display text-lg leading-tight">{product.name}</p>
                    <p className="mt-1 text-xs text-cream/50">{formatPrice(product.price)}</p>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => picks.forEach((product) => add(product))}
              className="mt-7 inline-flex items-center gap-3 border border-cream/30 px-6 py-3.5 text-[0.65rem] uppercase tracking-wide text-cream transition-colors duration-500 hover:bg-cream hover:text-espresso"
            >
              Add this ritual <Plus className="h-3.5 w-3.5" />
            </button>
            <Link
              href="/shop"
              className="ml-5 inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-wide text-cream/45 hover:text-cream"
            >
              Browse all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
