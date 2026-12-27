'use client';

import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { ArrowRight, Plus } from '@/components/ui/Icons';
import { Stars } from '@/components/ui/Stars';
import { WishlistButton } from '@/components/product/WishlistButton';
import { useCart } from '@/lib/cart';
import { EASE } from '@/lib/motion';
import type { BeauProduct } from '@/lib/types';
import { discountPercent, formatPrice } from '@/lib/utils';

interface ProductCardProps {
  product: BeauProduct;
  index?: number;
  preload?: boolean;
}

export function ProductCard({ product, index = 0, preload = false }: ProductCardProps) {
  const add = useCart((state) => state.add);
  const close = useCart((state) => state.close);
  const router = useRouter();
  const reduce = useReducedMotion();
  const off = discountPercent(product.price, product.regularPrice);

  const buyNow = () => {
    add(product);
    close();
    router.push('/cart');
  };

  return (
    <motion.article
      className="group"
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-5% 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay: index * 0.06 }}
    >
      <div className="product-frame aspect-[4/5] overflow-hidden">
        <Link href={`/product/${product.slug}`} className="absolute inset-0" aria-label={product.name}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            preload={preload}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-[1.4s] ease-silk group-hover:scale-[1.045]"
          />
        </Link>

        <WishlistButton
          product={product}
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-cream/90 backdrop-blur transition-colors hover:bg-cream"
        />

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-2">
          {product.badge && (
            <span className="bg-cream/95 px-2.5 py-1 text-[0.55rem] font-medium uppercase tracking-wide text-espresso">
              {product.badge}
            </span>
          )}
          {off > 0 && (
            <span className="bg-gold px-2.5 py-1 text-[0.55rem] font-medium uppercase tracking-wide text-cream">
              −{off}%
            </span>
          )}
        </div>

        <div className="absolute inset-x-3 bottom-3 hidden translate-y-0 grid-cols-2 gap-1.5 opacity-100 transition-all duration-500 ease-silk focus-within:translate-y-0 focus-within:opacity-100 lg:grid lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
          <button
            type="button"
            onClick={() => add(product)}
            className="flex items-center justify-between gap-2 bg-cream/95 px-3 py-2.5 text-[0.58rem] font-medium uppercase tracking-wide text-espresso backdrop-blur transition-colors duration-500 hover:bg-espresso hover:text-cream"
            aria-label={`Add ${product.name} to bag`}
          >
            Add to bag
            <Plus className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={buyNow}
            className="flex items-center justify-between gap-2 bg-espresso/95 px-3 py-2.5 text-[0.58rem] font-medium uppercase tracking-wide text-cream backdrop-blur transition-colors duration-500 hover:bg-gold-deep"
            aria-label={`Buy ${product.name} now`}
          >
            Buy now
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-lg leading-tight sm:text-xl">
            <Link href={`/product/${product.slug}`} className="link-underline">
              {product.name}
            </Link>
          </h3>
          {product.rating && product.rating > 0 ? (
            <div className="mt-1.5 flex items-center gap-1.5">
              <Stars rating={product.rating} size={11} />
              <span className="text-[0.6rem] text-taupe">
                {product.rating.toFixed(1)}
                {product.reviewCount ? ` (${product.reviewCount})` : ''}
              </span>
            </div>
          ) : null}
          <p className="mt-1 text-[0.6rem] uppercase tracking-wide text-taupe">{product.category}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-sm">{formatPrice(product.price)}</p>
          {off > 0 && (
            <p className="mt-1 text-[0.65rem] text-taupe line-through">
              {formatPrice(product.regularPrice)}
            </p>
          )}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => add(product)}
          className="flex items-center justify-center gap-2 border border-espresso/20 px-2 py-2.5 text-[0.55rem] font-medium uppercase tracking-wide text-espresso transition-colors duration-500 hover:border-espresso hover:bg-espresso hover:text-cream"
          aria-label={`Add ${product.name} to bag`}
        >
          Add to bag
          <Plus className="h-3 w-3" />
        </button>
        <button
          type="button"
          onClick={buyNow}
          className="flex items-center justify-center gap-2 bg-espresso px-2 py-2.5 text-[0.55rem] font-medium uppercase tracking-wide text-cream transition-colors duration-500 hover:bg-gold-deep"
          aria-label={`Buy ${product.name} now`}
        >
          Buy now
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </motion.article>
  );
}
