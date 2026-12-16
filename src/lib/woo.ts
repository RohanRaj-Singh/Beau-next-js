import { PRODUCTS } from '@/data/catalog';
import type { BeauProduct } from '@/lib/types';

const WOO_BASE_URL = process.env.WOO_BASE_URL ?? 'https://beau.pk';

interface StoreProduct {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  prices?: {
    price?: string;
    regular_price?: string;
    currency_code?: string;
  };
  images?: { src?: string }[];
  is_purchasable?: boolean;
  type?: string;
}

function toNumber(value?: string): number | undefined {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

/**
 * Pulls live prices from the public WooCommerce Store API and merges them
 * into the editorial catalogue. If beau.pk is unreachable (offline build,
 * rate limit, CORS-free server request blocked) the catalogue is used as-is.
 */
export async function getProducts(): Promise<BeauProduct[]> {
  try {
    const response = await fetch(`${WOO_BASE_URL}/wp-json/wc/store/v1/products?per_page=50`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) return PRODUCTS;

    const live = (await response.json()) as StoreProduct[];
    const liveById = new Map(live.map((product) => [product.id, product]));

    return PRODUCTS.map((product) => {
      const remote = liveById.get(product.id);
      if (!remote) return product;

      return {
        ...product,
        price: toNumber(remote.prices?.price) ?? product.price,
        regularPrice: toNumber(remote.prices?.regular_price) ?? product.regularPrice,
        purchasable: remote.is_purchasable ?? product.purchasable,
        external: remote.type === 'external' ? true : product.external,
      };
    });
  } catch {
    return PRODUCTS;
  }
}

export async function getProduct(slug: string): Promise<BeauProduct | undefined> {
  const products = await getProducts();
  return products.find((product) => product.slug === slug);
}

export async function getRelatedProducts(slug: string, limit = 4): Promise<BeauProduct[]> {
  const products = await getProducts();
  const current = products.find((product) => product.slug === slug);
  if (!current) return products.slice(0, limit);
  return products
    .filter((product) => product.slug !== slug)
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category))
    .slice(0, limit);
}
