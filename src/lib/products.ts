import type { BeauProduct } from '@/lib/types';

/** The newest serum in the catalogue, found by name rather than a fixed ID. */
export function findSerum(products: BeauProduct[]): BeauProduct | undefined {
  return products.find((product) => /serum/i.test(product.name));
}
