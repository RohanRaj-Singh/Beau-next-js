'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { ArrowRight, Bag, Minus, Plus } from '@/components/ui/Icons';
import { WishlistButton } from '@/components/product/WishlistButton';
import { useCart } from '@/lib/cart';
import type { BeauProduct } from '@/lib/types';

export function AddToBag({ product }: { product: BeauProduct }) {
  const [quantity, setQuantity] = useState(1);
  const add = useCart((state) => state.add);
  const close = useCart((state) => state.close);
  const router = useRouter();

  const buyNow = () => {
    add(product, quantity);
    close();
    router.push('/cart');
  };

  return (
    <div className="mt-8 space-y-4">
      <div className="flex items-stretch gap-3">
        <div className="flex items-center border border-espresso/20">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="p-3 text-taupe transition-colors hover:text-espresso"
            aria-label="Decrease quantity"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-8 text-center text-sm" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(9, q + 1))}
            className="p-3 text-taupe transition-colors hover:text-espresso"
            aria-label="Increase quantity"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => add(product, quantity)}
          className="btn-solid flex-1"
        >
          Add to bag <Bag className="h-4 w-4" />
        </button>
      </div>

      <button type="button" onClick={buyNow} className="btn-gold w-full">
        Buy now <ArrowRight className="h-4 w-4" />
      </button>

      <div className="flex items-center justify-between gap-4">
        <p className="text-xs text-taupe">
          Free express shipping over Rs 2,000 · 7-day easy returns
        </p>
        <WishlistButton product={product} withLabel className="shrink-0" />
      </div>
    </div>
  );
}
