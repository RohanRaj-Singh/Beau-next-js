'use client';

import { Heart } from '@/components/ui/Icons';
import type { BeauProduct } from '@/lib/types';
import { useMounted } from '@/lib/use-mounted';
import { cn } from '@/lib/utils';
import { useWishlist } from '@/lib/wishlist';

interface WishlistButtonProps {
  product: BeauProduct;
  className?: string;
  withLabel?: boolean;
}

export function WishlistButton({ product, className, withLabel = false }: WishlistButtonProps) {
  const mounted = useMounted();
  const items = useWishlist((state) => state.items);
  const toggle = useWishlist((state) => state.toggle);
  const active = mounted && items.some((item) => item.id === product.id);

  return (
    <button
      type="button"
      onClick={() => toggle(product)}
      aria-pressed={active}
      aria-label={active ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
      className={cn(
        'inline-flex items-center justify-center gap-2 transition-colors duration-300',
        active ? 'text-gold-deep' : 'text-espresso hover:text-gold-deep',
        className,
      )}
    >
      <Heart className="h-4 w-4" fill={active ? 'currentColor' : 'none'} />
      {withLabel && (
        <span className="text-[0.62rem] font-medium uppercase tracking-wide">
          {active ? 'Saved' : 'Save'}
        </span>
      )}
    </button>
  );
}
