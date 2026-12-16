import Link from 'next/link';

import { ProductGrid } from '@/components/product/ProductGrid';
import { ArrowRight } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { BeauProduct } from '@/lib/types';

export function Bestsellers({ products }: { products: BeauProduct[] }) {
  return (
    <section className="border-t border-espresso/10 bg-cream/60 py-20 lg:py-28">
      <div className="shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Must-haves"
              title={
                <>
                  The <em className="text-gold">icons</em>
                </>
              }
              intro="The formulas our community reaches for again and again."
            />
          </Reveal>
          <Link href="/shop" className="btn-ghost shrink-0 pb-1">
            Shop all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <ProductGrid products={products} className="mt-12 lg:mt-16" preloadCount={2} />
      </div>
    </section>
  );
}
