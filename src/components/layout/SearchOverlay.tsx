'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { ArrowRight, Close, Search as SearchIcon } from '@/components/ui/Icons';
import { useBodyLock } from '@/lib/use-body-lock';
import { EASE } from '@/lib/motion';
import type { BeauProduct } from '@/lib/types';
import { formatPrice } from '@/lib/utils';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  products: BeauProduct[];
}

export function SearchOverlay({ open, onClose, products }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const reduce = useReducedMotion();
  useBodyLock(open);

  const close = useCallback(() => {
    setQuery('');
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 250);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products
      .filter((product) =>
        `${product.name} ${product.category} ${product.subtitle}`.toLowerCase().includes(q),
      )
      .slice(0, 6);
  }, [products, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[85] bg-bone"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          role="dialog"
          aria-modal="true"
          aria-label="Search products"
        >
          <div className="shell flex h-full flex-col py-6">
            <div className="flex items-center justify-between">
              <p className="eyebrow">Search</p>
              <button
                type="button"
                onClick={close}
                className="p-2 text-espresso transition-colors hover:text-gold-deep"
                aria-label="Close search"
              >
                <Close className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-10 flex items-center gap-4 border-b border-espresso/20 pb-5 sm:mt-16">
              <SearchIcon className="h-6 w-6 shrink-0 text-gold-deep" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search serums, creams, rituals…"
                className="w-full bg-transparent font-display text-3xl text-espresso placeholder:text-taupe/50 focus:outline-none sm:text-5xl"
                aria-label="Search"
              />
            </div>

            <div className="mt-10 flex-1 overflow-y-auto pb-10">
              <p className="eyebrow mb-6">{query ? `${results.length} results` : 'Most loved'}</p>
              {results.length > 0 ? (
                <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                  {results.map((product, index) => (
                    <motion.li
                      key={product.id}
                      initial={reduce ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: EASE, delay: index * 0.04 }}
                    >
                      <Link
                        href={`/product/${product.slug}`}
                        onClick={close}
                        className="group flex items-center gap-5 border-b border-espresso/10 py-4"
                      >
                        <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-champagne/40">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            sizes="64px"
                            className="object-cover transition-transform duration-700 ease-silk group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-xl">{product.name}</p>
                          <p className="mt-1 text-[0.65rem] uppercase tracking-wide text-taupe">
                            {product.category}
                          </p>
                        </div>
                        <span className="text-sm text-taupe">{formatPrice(product.price)}</span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-4">
                  <p className="font-display text-2xl text-taupe">
                    Nothing by that name — yet.
                  </p>
                  <Link href="/shop" onClick={close} className="btn-ghost">
                    Browse the collection <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

