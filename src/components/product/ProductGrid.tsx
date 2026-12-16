'use client';

import { ProductCard } from '@/components/product/ProductCard';
import { cn } from '@/lib/utils';
import type { BeauProduct } from '@/lib/types';

interface ProductGridProps {
  products: BeauProduct[];
  className?: string;
  preloadCount?: number;
}

export function ProductGrid({ products, className, preloadCount = 0 }: ProductGridProps) {
  return (
    <div className={cn('grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4', className)}>
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          index={index}
          preload={index < preloadCount}
        />
      ))}
    </div>
  );
}
