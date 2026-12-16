'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import { useMemo, useState } from 'react';

import { ProductCard } from '@/components/product/ProductCard';
import { ArrowUpRight } from '@/components/ui/Icons';
import { CATEGORIES } from '@/data/catalog';
import { EASE } from '@/lib/motion';
import type { BeauProduct } from '@/lib/types';

type Category = (typeof CATEGORIES)[number];
type Sort = 'featured' | 'price-asc' | 'price-desc' | 'name';

const SORTS: { value: Sort; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Alphabetical' },
];

export function ShopBrowser({
  products,
  initialCategory,
}: {
  products: BeauProduct[];
  initialCategory?: string;
}) {
  const [category, setCategory] = useState<Category>(
    CATEGORIES.includes(initialCategory as Category) ? (initialCategory as Category) : 'All',
  );
  const [sort, setSort] = useState<Sort>('featured');
  const reduce = useReducedMotion();

  const visible = useMemo(() => {
    const filtered =
      category === 'All' ? products : products.filter((product) => product.category === category);
    const sorted = [...filtered];
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    return sorted;
  }, [category, products, sort]);

  return (
    <section className="shell pb-20 lg:pb-28">
      <div className="sticky top-[4.2rem] z-30 -mx-5 border-y border-espresso/10 bg-bone/90 px-5 backdrop-blur-md sm:-mx-8 sm:px-8 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:backdrop-blur-none">
        <div className="flex items-center gap-4 overflow-x-auto py-4 no-scrollbar lg:justify-between lg:overflow-visible lg:py-0">
          <div className="flex items-center gap-2" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={category === item}
                onClick={() => setCategory(item)}
                className={`relative whitespace-nowrap border px-4 py-2 text-[0.62rem] uppercase tracking-wide transition-colors duration-500 ${
                  category === item
                    ? 'border-espresso bg-espresso text-cream'
                    : 'border-espresso/15 text-taupe hover:border-espresso/40 hover:text-espresso'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden text-[0.6rem] uppercase tracking-wide text-taupe sm:block">
              {visible.length} {visible.length === 1 ? 'piece' : 'pieces'}
            </span>
            <label htmlFor="sort" className="sr-only">
              Sort products
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as Sort)}
              className="border border-espresso/15 bg-transparent px-3 py-2 text-[0.62rem] uppercase tracking-wide text-taupe focus:border-espresso focus:outline-none"
            >
              {SORTS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-10 lg:mt-14">
        <AnimatePresence mode="popLayout">
          {visible.length > 0 ? (
            <motion.div
              key={`${category}-${sort}`}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4"
            >
              {visible.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-24 text-center"
            >
              <p className="font-display text-3xl">Nothing in this ritual yet.</p>
              <p className="mt-3 text-sm text-taupe">
                Try another category, or browse the full collection.
              </p>
              <button
                type="button"
                onClick={() => setCategory('All')}
                className="btn-outline mt-8"
              >
                View everything
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-20 flex flex-col items-start justify-between gap-6 bg-champagne/50 px-6 py-10 sm:flex-row sm:items-center sm:px-10">
        <div>
          <p className="eyebrow text-gold-deep">Not sure where to start?</p>
          <p className="mt-2 font-display text-2xl sm:text-3xl">Let your skin answer one question.</p>
        </div>
        <Link href="/#ritual-finder" className="btn-solid shrink-0">
          Find your ritual <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
