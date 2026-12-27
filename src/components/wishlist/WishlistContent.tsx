'use client';

import Link from 'next/link';

import { ProductGrid } from '@/components/product/ProductGrid';
import { ArrowRight, Heart } from '@/components/ui/Icons';
import { useMounted } from '@/lib/use-mounted';
import { useWishlist } from '@/lib/wishlist';

export function WishlistContent() {
  const mounted = useMounted();
  const items = useWishlist((state) => state.items);

  if (!mounted) {
    return <div className="shell min-h-[30vh] py-16" aria-busy="true" />;
  }

  if (items.length === 0) {
    return (
      <section className="shell flex min-h-[45vh] flex-col items-center justify-center pb-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-espresso/15 text-gold-deep">
          <Heart className="h-6 w-6" />
        </span>
        <h2 className="mt-6 text-display-md">Nothing saved yet.</h2>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-taupe">
          Tap the heart on any piece to keep it here for later. Your wishlist stays on this
          device.
        </p>
        <Link href="/shop" className="btn-solid mt-8">
          Explore the collection <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    );
  }

  return (
    <section className="shell pb-20 lg:pb-28">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-espresso/10 pb-5">
        <p className="eyebrow">
          {items.length} saved {items.length === 1 ? 'piece' : 'pieces'}
        </p>
        <Link href="/shop" className="btn-ghost text-taupe">
          Continue shopping <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <ProductGrid products={items} className="mt-10" />
    </section>
  );
}
