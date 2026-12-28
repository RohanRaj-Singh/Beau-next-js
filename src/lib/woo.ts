import { PRODUCTS } from '@/data/catalog';
import { readMemoryCache, withMemoryCache, writeMemoryCache } from '@/lib/cache';
import {
  pakistanProvinceLabel,
  requiresPaymentRedirect,
  type CheckoutConfig,
  type CheckoutPayload,
  type CheckoutResult,
  type OrderDetails,
  type PaymentMethod,
} from '@/lib/checkout';
import { calculateShipping, DEFAULT_SHIPPING_POLICY, type ShippingPolicy } from '@/lib/shipping';
import type { BeauProduct, ProductCategory, ProductReview } from '@/lib/types';
import { stripHtml } from '@/lib/utils';

const WOO_BASE_URL = (process.env.WOO_BASE_URL ?? 'https://api.beau.pk').replace(/\/$/, '');

export class WooApiError extends Error {
  code: string;
  status?: number;

  constructor(message: string, code: string, status?: number) {
    super(message);
    this.name = 'WooApiError';
    this.code = code;
    this.status = status;
  }
}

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
  average_rating?: string | number;
  rating_count?: number;
  review_count?: number;
}

interface WooRestProduct {
  id: number;
  name: string;
  slug: string;
  permalink?: string;
  type?: string;
  status?: string;
  purchasable?: boolean;
  catalog_visibility?: string;
  price?: string;
  regular_price?: string;
  sale_price?: string;
  description?: string;
  short_description?: string;
  stock_status?: string;
  average_rating?: string | number;
  rating_count?: number | string;
  related_ids?: number[];
  categories?: { id: number; name: string; slug: string }[];
  images?: { src?: string }[];
  meta_data?: { key: string; value: unknown }[];
}

const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Serums',
  'Cleansers',
  'Moisturisers',
  'Body',
  'Sets',
];

function toNumber(value?: string): number | undefined {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function parseAmount(value: unknown): number | undefined {
  if (typeof value === 'number') return Number.isFinite(value) ? value : undefined;
  if (typeof value !== 'string' || value.trim() === '') return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function toRating(value: unknown): number {
  const parsed = parseAmount(value);
  if (parsed === undefined) return 0;
  return Math.max(0, Math.min(5, parsed));
}

function productMeta(product: WooRestProduct, key: string): string {
  const entry = (product.meta_data ?? []).find((item) => item.key === key);
  if (!entry || entry.value == null) return '';
  return typeof entry.value === 'string' ? entry.value : String(entry.value);
}

function toCategory(value: string | undefined): ProductCategory | undefined {
  if (!value) return undefined;
  const wanted = value.trim().toLowerCase();
  return PRODUCT_CATEGORIES.find((category) => category.toLowerCase() === wanted);
}

async function getStoreProducts(): Promise<Map<number, StoreProduct>> {
  return withMemoryCache(
    'woo:store-products',
    async () => {
      const response = await fetch(`${WOO_BASE_URL}/wp-json/wc/store/v1/products?per_page=50`, {
        next: { revalidate: 120 },
        signal: AbortSignal.timeout(10000),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error(`Store API responded with ${response.status}`);
      const live = (await response.json()) as StoreProduct[];
      return new Map(live.map((product) => [product.id, product]));
    },
    () => new Map(),
  );
}

async function getRestProducts(): Promise<WooRestProduct[]> {
  return withMemoryCache(
    'woo:products',
    async () => {
      const live = await wooRest<WooRestProduct[]>('/products?per_page=100&context=edit', {}, 120);
      if (!Array.isArray(live)) throw new Error('Unexpected WooCommerce products response');
      return live;
    },
    () => [],
  );
}

function buildLiveProduct(
  live: WooRestProduct,
  editorial: BeauProduct | undefined,
): BeauProduct | null {
  const price = parseAmount(live.price) ?? parseAmount(live.regular_price) ?? editorial?.price;
  if (price === undefined) return null;

  const regularPrice = parseAmount(live.regular_price) ?? editorial?.regularPrice ?? price;
  const liveCategory = live.categories?.find(
    (category) => category.name && category.name.toLowerCase() !== 'uncategorized',
  );
  const category = toCategory(liveCategory?.name) ?? editorial?.category ?? 'Sets';
  const liveImages = (live.images ?? [])
    .map((image) => image.src)
    .filter((src): src is string => Boolean(src));
  const images = editorial?.images?.length ? editorial.images : liveImages;
  const description = stripHtml(live.description ?? '') || editorial?.description || '';
  const shortDescription =
    stripHtml(live.short_description ?? '') ||
    editorial?.shortDescription ||
    description.slice(0, 180);
  const rating = toRating(live.average_rating);
  const reviewCount = Math.round(parseAmount(live.rating_count) ?? 0);

  return {
    id: live.id,
    slug: editorial?.slug ?? live.slug,
    name: stripHtml(live.name ?? '') || editorial?.name || 'BEAU piece',
    subtitle: productMeta(live, '_beau_subtitle') || editorial?.subtitle || '',
    price,
    regularPrice,
    currency: editorial?.currency ?? 'PKR',
    category,
    badge: editorial?.badge,
    shortDescription,
    description,
    howToUse: productMeta(live, '_beau_how_to_use') || editorial?.howToUse || '',
    images: images.length > 0 ? images : ['/beau/brand/champagne-tile.png'],
    href: live.permalink || editorial?.href || '#',
    purchasable: live.purchasable ?? editorial?.purchasable ?? true,
    external: live.type === 'external',
    rating: rating > 0 ? rating : editorial?.rating,
    reviewCount: reviewCount > 0 ? reviewCount : editorial?.reviewCount,
    relatedIds: live.related_ids?.length ? live.related_ids : editorial?.relatedIds,
  };
}

/**
 * WooCommerce (api.beau.pk) is the source of truth for the catalogue. Live
 * products are read from the authenticated REST API and enriched with the
 * editorial assets and metadata by product ID. If the store is unreachable the
 * public Store API and finally the editorial catalogue are used, so the site
 * always builds.
 */
export async function getProducts(): Promise<BeauProduct[]> {
  const liveProducts = await getRestProducts();

  if (liveProducts.length > 0) {
    const editorialById = new Map(PRODUCTS.map((product) => [product.id, product]));
    const built: BeauProduct[] = [];
    const seen = new Set<number>();

    for (const live of liveProducts) {
      if (live.status && live.status !== 'publish') continue;
      if (live.catalog_visibility === 'hidden') continue;
      const product = buildLiveProduct(live, editorialById.get(live.id));
      if (!product || seen.has(product.id)) continue;
      seen.add(product.id);
      built.push(product);
    }

    const ordered: BeauProduct[] = [];
    for (const editorial of PRODUCTS) {
      const found = built.find((product) => product.id === editorial.id);
      if (found) ordered.push(found);
    }
    for (const product of built) {
      if (!ordered.some((item) => item.id === product.id)) ordered.push(product);
    }
    if (ordered.length > 0) return ordered;
  }

  const storeProducts = await getStoreProducts();
  return PRODUCTS.map((product) => {
    const store = storeProducts.get(product.id);
    if (!store) return product;

    const rating = toRating(store.average_rating);
    const reviewCount = store.review_count ?? store.rating_count ?? 0;

    return {
      ...product,
      price: toNumber(store.prices?.price) ?? product.price,
      regularPrice: toNumber(store.prices?.regular_price) ?? product.regularPrice,
      purchasable: store.is_purchasable ?? product.purchasable,
      external: store.type === 'external' ? true : product.external,
      rating: rating > 0 ? rating : product.rating,
      reviewCount: reviewCount > 0 ? reviewCount : product.reviewCount,
    };
  });
}

export async function getProduct(slug: string): Promise<BeauProduct | undefined> {
  const products = await getProducts();
  return products.find((product) => product.slug === slug);
}

export async function getRelatedProducts(slug: string, limit = 4): Promise<BeauProduct[]> {
  const products = await getProducts();
  const current = products.find((product) => product.slug === slug);
  if (!current) return products.slice(0, limit);

  const byId = new Map(products.map((product) => [product.id, product]));
  const related: BeauProduct[] = [];

  for (const id of current.relatedIds ?? []) {
    if (related.length >= limit) break;
    const candidate = byId.get(id);
    if (candidate && candidate.slug !== slug && !related.some((item) => item.id === candidate.id)) {
      related.push(candidate);
    }
  }

  const remaining = products
    .filter((product) => product.slug !== slug && !related.some((item) => item.id === product.id))
    .sort(
      (a, b) => Number(b.category === current.category) - Number(a.category === current.category),
    );

  return [...related, ...remaining].slice(0, limit);
}

/* -------------------------------------------------------------------------- */
/* WooCommerce REST API (server-only, authenticated with consumer keys)       */
/* -------------------------------------------------------------------------- */

function wooAuthorization(): string | null {
  const key = process.env.WC_CONSUMER_KEY;
  const secret = process.env.WC_CONSUMER_SECRET;
  if (!key || !secret) return null;
  return `Basic ${Buffer.from(`${key}:${secret}`).toString('base64')}`;
}

const RETRYABLE_METHODS = new Set(['GET', 'PUT', 'PATCH']);

async function wooRest<T>(path: string, init: RequestInit = {}, revalidate?: number): Promise<T> {
  const authorization = wooAuthorization();
  if (!authorization) {
    throw new WooApiError('WooCommerce credentials are not configured.', 'WOO_NOT_CONFIGURED');
  }

  const method = (init.method ?? 'GET').toUpperCase();
  const attempts = RETRYABLE_METHODS.has(method) ? 3 : 1;
  let lastError: WooApiError | null = null;

  for (let attempt = 1; attempt <= attempts; attempt++) {
    let response: Response;
    try {
      response = await fetch(`${WOO_BASE_URL}/wp-json/wc/v3${path}`, {
        ...init,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: authorization,
        },
        ...(revalidate === undefined ? { cache: 'no-store' as const } : { next: { revalidate } }),
        signal: AbortSignal.timeout(25000),
      });
    } catch {
      lastError = new WooApiError('We could not reach the WooCommerce store.', 'WOO_UNREACHABLE');
      if (attempt < attempts) {
        await new Promise((resolve) => setTimeout(resolve, 1200));
        continue;
      }
      throw lastError;
    }

    const text = await response.text();
    let data: unknown = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = null;
      }
    }

    if (response.ok) return data as T;

    const message =
      data && typeof data === 'object' && 'message' in data
        ? String((data as { message?: unknown }).message)
        : `WooCommerce responded with status ${response.status}.`;
    lastError = new WooApiError(
      message,
      response.status === 401 || response.status === 403 ? 'WOO_AUTH' : 'WOO_ERROR',
      response.status,
    );
    if (response.status < 500 || attempt === attempts) throw lastError;
    await new Promise((resolve) => setTimeout(resolve, 1200));
  }

  throw lastError ?? new WooApiError('WooCommerce request failed.', 'WOO_ERROR');
}

/* ---------------------------------- Shipping ------------------------------- */

interface WooShippingZone {
  id: number;
  name?: string;
}

interface WooShippingLocation {
  code?: string;
  type?: string;
}

interface WooShippingMethod {
  id: number;
  title?: string;
  method_id?: string;
  enabled?: boolean | string;
  settings?: Record<string, { value?: string | number }>;
}

async function readShippingPolicy(): Promise<ShippingPolicy> {
  const policy: ShippingPolicy = { ...DEFAULT_SHIPPING_POLICY };
  const zones = await wooRest<WooShippingZone[]>('/shipping/zones', {}, 300);
  if (!Array.isArray(zones) || zones.length === 0) return policy;

  // Prefer the zone named for Pakistan, otherwise check zone locations for PK.
  let pakistanZone = zones.find((zone) => zone.id !== 0 && /pakistan/i.test(zone.name ?? ''));
  if (!pakistanZone) {
    for (const zone of zones) {
      if (zone.id === 0) continue;
      try {
        const locations = await wooRest<WooShippingLocation[]>(
          `/shipping/zones/${zone.id}/locations`,
          {},
          300,
        );
        const coversPakistan = locations.some(
          (location) => location.type !== 'continent' && location.code?.toUpperCase() === 'PK',
        );
        if (coversPakistan) {
          pakistanZone = zone;
          break;
        }
      } catch (error) {
        console.error(
          `[shipping] locations lookup failed for zone ${zone.id}: ${
            error instanceof Error ? error.message : String(error)
          }`,
        );
      }
    }
  }

  const candidates = [
    ...(pakistanZone ? [pakistanZone] : []),
    ...zones.filter((zone) => zone.id !== pakistanZone?.id),
  ];

  let enabled: WooShippingMethod[] = [];
  for (const zone of candidates) {
    try {
      const methods = await wooRest<WooShippingMethod[]>(
        `/shipping/zones/${zone.id}/methods`,
        {},
        300,
      );
      const zoneEnabled = (methods ?? []).filter(
        (method) => method.enabled !== false && method.enabled !== 'no',
      );
      if (zoneEnabled.length > 0) {
        enabled = zoneEnabled;
        break;
      }
    } catch (error) {
      console.error(
        `[shipping] methods lookup failed for zone ${zone.id}: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
  }

  let sawFlatRate = false;
  let sawFreeShipping = false;

  for (const method of enabled) {
    if (method.method_id === 'flat_rate') {
      const cost = parseAmount(method.settings?.cost?.value);
      if (cost !== undefined && cost >= 0) {
        policy.flatRate = cost;
        sawFlatRate = true;
      }
      const shippingTitle = method.title?.trim();
      if (shippingTitle && shippingTitle.toLowerCase() !== 'flat rate') {
        policy.label = stripHtml(shippingTitle);
      }
    }

    if (method.method_id === 'free_shipping') {
      sawFreeShipping = true;
      const requires =
        typeof method.settings?.requires?.value === 'string'
          ? method.settings.requires.value
          : '';
      const minAmount = parseAmount(method.settings?.min_amount?.value);
      if (requires !== 'coupon' && minAmount !== undefined && minAmount > 0) {
        policy.freeThreshold = minAmount;
      }
    }
  }

  if (sawFreeShipping && !sawFlatRate) {
    policy.flatRate = 0;
  }

  return policy;
}

export async function getShippingPolicy(): Promise<ShippingPolicy> {
  return withMemoryCache(
    'woo:shipping-policy',
    () => readShippingPolicy(),
    () => ({ ...DEFAULT_SHIPPING_POLICY }),
  );
}

/* --------------------------------- Payments -------------------------------- */

interface WooGateway {
  id?: string;
  title?: string;
  description?: string;
  enabled?: boolean | string;
}

export const FALLBACK_PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'cod',
    title: 'Cash on delivery',
    description: 'Pay in cash when your order arrives at your door.',
  },
];

const GATEWAY_PRIORITY: Record<string, number> = { cod: 0, bacs: 1, cheque: 2 };

export async function getPaymentMethods(): Promise<PaymentMethod[]> {
  return withMemoryCache(
    'woo:payment-methods',
    async () => {
      const gateways = await wooRest<WooGateway[]>('/payment_gateways', {}, 300);
      const methods = (gateways ?? [])
        .filter(
          (gateway) =>
            Boolean(gateway.id) && (gateway.enabled === true || gateway.enabled === 'yes'),
        )
        .map((gateway) => ({
          id: gateway.id as string,
          title: stripHtml(gateway.title ?? gateway.id ?? '') || (gateway.id as string),
          description: stripHtml(gateway.description ?? ''),
        }))
        .sort(
          (a, b) =>
            (GATEWAY_PRIORITY[a.id] ?? 10) - (GATEWAY_PRIORITY[b.id] ?? 10) ||
            a.title.localeCompare(b.title),
        );
      return methods.length > 0 ? methods : FALLBACK_PAYMENT_METHODS;
    },
    () => FALLBACK_PAYMENT_METHODS,
  );
}

export async function getCheckoutConfig(): Promise<CheckoutConfig> {
  const [paymentMethods, shipping] = await Promise.all([
    getPaymentMethods(),
    getShippingPolicy(),
  ]);
  return { paymentMethods, shipping };
}

/* --------------------------------- Reviews --------------------------------- */

interface WooReviewRecord {
  id?: number;
  reviewer?: string;
  review?: string;
  rating?: number | string;
  verified?: boolean;
  date_created?: string;
}

export interface ProductReviewsResult {
  reviews: ProductReview[];
  unavailable: boolean;
}

async function loadProductReviews(productId: number, limit: number): Promise<ProductReview[]> {
  const records = await wooRest<WooReviewRecord[]>(
    `/products/reviews?product=${productId}&status=approved&per_page=${limit}&orderby=date&order=desc`,
  );
  return (records ?? [])
    .map((record) => ({
      id: Number(record.id ?? 0),
      reviewer: stripHtml(record.reviewer ?? '') || 'A BEAU customer',
      review: stripHtml(record.review ?? ''),
      rating: toRating(record.rating),
      verified: Boolean(record.verified),
      date: record.date_created ?? '',
    }))
    .filter((review) => review.review.length > 0);
}

export async function getProductReviewsResult(
  productId: number,
  limit = 20,
): Promise<ProductReviewsResult> {
  const key = `woo:reviews:${productId}`;
  try {
    const reviews = await loadProductReviews(productId, limit);
    return { reviews: writeMemoryCache(key, reviews), unavailable: false };
  } catch (error) {
    console.error(
      `[reviews] could not load reviews for product ${productId}: ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
    return { reviews: readMemoryCache<ProductReview[]>(key) ?? [], unavailable: true };
  }
}

export async function getProductReviews(productId: number, limit = 20): Promise<ProductReview[]> {
  const result = await getProductReviewsResult(productId, limit);
  return result.reviews;
}

export interface ReviewInput {
  productId: number;
  rating: number;
  name: string;
  email: string;
  content: string;
}

/** Creates a WooCommerce review on hold so the store team moderates it. */
export async function createProductReview(input: ReviewInput): Promise<void> {
  await wooRest<WooReviewRecord>('/products/reviews', {
    method: 'POST',
    body: JSON.stringify({
      product_id: input.productId,
      reviewer: input.name,
      reviewer_email: input.email,
      review: input.content,
      rating: input.rating,
      status: 'hold',
    }),
  });
}

/* ---------------------------------- Orders --------------------------------- */

interface WooProductRecord {
  id: number;
  name: string;
  price?: string;
  stock_status?: string;
  manage_stock?: boolean;
  stock_quantity?: number | null;
}

interface WooOrderAddress {
  first_name?: string;
  last_name?: string;
  address_1?: string;
  address_2?: string;
  city?: string;
  state?: string;
  postcode?: string;
  country?: string;
  email?: string;
  phone?: string;
}

interface WooOrderLineItem {
  name?: string;
  quantity?: number;
  total?: string;
  total_tax?: string;
}

interface WooShippingLine {
  method_title?: string;
  total?: string;
}

interface WooOrderRecord {
  id: number;
  number?: string;
  order_key?: string;
  status?: string;
  total?: string;
  shipping_total?: string;
  currency?: string;
  payment_method?: string;
  payment_method_title?: string;
  payment_url?: string;
  billing?: WooOrderAddress;
  line_items?: WooOrderLineItem[];
  shipping_lines?: WooShippingLine[];
  customer_note?: string;
  date_created?: string;
}

function resolveOrderKey(order: WooOrderRecord): string {
  if (order.order_key) return order.order_key;
  if (order.payment_url) {
    try {
      return new URL(order.payment_url).searchParams.get('key') ?? '';
    } catch {
      return '';
    }
  }
  return '';
}

function resolvePaymentUrl(order: WooOrderRecord, paymentMethod: string): string | undefined {
  if (!requiresPaymentRedirect(paymentMethod)) return undefined;
  if (order.payment_url) return order.payment_url;
  const key = resolveOrderKey(order);
  if (!key) return undefined;
  return `${WOO_BASE_URL}/checkout/order-pay/${order.id}/?pay_for_order=true&key=${encodeURIComponent(key)}`;
}

function initialOrderStatus(paymentMethod: string): string {
  if (paymentMethod === 'cod') return 'processing';
  if (paymentMethod === 'bacs' || paymentMethod === 'cheque') return 'on-hold';
  return 'pending';
}

export async function createWooOrder(payload: CheckoutPayload): Promise<CheckoutResult> {
  const config = await getCheckoutConfig();
  const paymentMethod =
    config.paymentMethods.find((method) => method.id === payload.paymentMethod) ??
    config.paymentMethods[0];

  const productIds = [...new Set(payload.items.map((item) => item.id))];
  const products = await wooRest<WooProductRecord[]>(
    `/products?include=${productIds.join(',')}&per_page=${productIds.length}`,
  );
  const productById = new Map((products ?? []).map((product) => [product.id, product]));

  let subtotal = 0;
  for (const item of payload.items) {
    const product = productById.get(item.id);
    if (!product) {
      throw new WooApiError(
        'One of the pieces in your bag is no longer available.',
        'WOO_VALIDATION',
        422,
      );
    }
    if (product.stock_status === 'outofstock') {
      throw new WooApiError(`${stripHtml(product.name)} is out of stock.`, 'WOO_VALIDATION', 422);
    }
    if (
      product.manage_stock &&
      typeof product.stock_quantity === 'number' &&
      product.stock_quantity < item.quantity
    ) {
      throw new WooApiError(
        `Only ${product.stock_quantity} left of ${stripHtml(product.name)}.`,
        'WOO_VALIDATION',
        422,
      );
    }
    const price = parseAmount(product.price);
    if (price === undefined) {
      throw new WooApiError(
        `${stripHtml(product.name)} is currently unavailable.`,
        'WOO_VALIDATION',
        422,
      );
    }
    subtotal += price * item.quantity;
  }

  const shippingTotal = calculateShipping(subtotal, config.shipping);
  const { address } = payload;
  const shippingAddress = {
    first_name: address.firstName,
    last_name: address.lastName,
    address_1: address.address1,
    address_2: address.address2,
    city: address.city,
    state: address.state,
    postcode: address.postcode,
    country: 'PK',
  };

  const orderPayload = {
    payment_method: paymentMethod.id,
    payment_method_title: paymentMethod.title,
    set_paid: false,
    status: initialOrderStatus(paymentMethod.id),
    billing: {
      ...shippingAddress,
      email: address.email,
      phone: address.phone,
    },
    shipping: shippingAddress,
    line_items: payload.items.map((item) => ({
      product_id: item.id,
      quantity: item.quantity,
    })),
    shipping_lines: [
      {
        method_id: shippingTotal > 0 ? 'flat_rate' : 'free_shipping',
        method_title:
          shippingTotal > 0 ? config.shipping.label : 'Complimentary express shipping',
        total: String(shippingTotal),
      },
    ],
    customer_note: payload.note?.trim() || undefined,
    meta_data: [{ key: '_beau_checkout_source', value: 'next-storefront' }],
  };

  const order = await wooRest<WooOrderRecord>('/orders', {
    method: 'POST',
    body: JSON.stringify(orderPayload),
  });

  if (!order || typeof order.id !== 'number') {
    throw new WooApiError('WooCommerce did not return an order.', 'WOO_ERROR');
  }

  return {
    orderId: order.id,
    orderNumber: order.number || String(order.id),
    orderKey: resolveOrderKey(order),
    status: order.status ?? initialOrderStatus(paymentMethod.id),
    total: parseAmount(order.total) ?? subtotal + shippingTotal,
    currency: order.currency ?? 'PKR',
    paymentMethod: paymentMethod.id,
    paymentMethodTitle: order.payment_method_title || paymentMethod.title,
    paymentUrl: resolvePaymentUrl(order, paymentMethod.id),
    instructions: paymentMethod.description,
  };
}

async function buildOrderDetails(order: WooOrderRecord): Promise<OrderDetails> {
  const paymentMethod = order.payment_method ?? '';
  let instructions = '';
  const methods = await getPaymentMethods();
  const gateway = methods.find((method) => method.id === paymentMethod);
  if (gateway) instructions = gateway.description;

  const items = (order.line_items ?? []).map((item) => ({
    name: stripHtml(item.name ?? '') || 'BEAU piece',
    quantity: Number(item.quantity ?? 0),
    total: (parseAmount(item.total) ?? 0) + (parseAmount(item.total_tax) ?? 0),
  }));
  const subtotal = items.reduce((total, item) => total + item.total, 0);
  const billing = order.billing ?? {};
  const customerName = [billing.first_name, billing.last_name]
    .filter(Boolean)
    .join(' ')
    .trim();
  const address = [
    billing.address_1,
    billing.address_2,
    billing.city,
    billing.state ? pakistanProvinceLabel(billing.state) : undefined,
    billing.postcode,
    billing.country === 'PK' ? 'Pakistan' : billing.country,
  ].filter((line): line is string => Boolean(line && line.trim()));

  return {
    orderId: order.id,
    orderNumber: order.number || String(order.id),
    status: order.status ?? 'pending',
    total: parseAmount(order.total) ?? subtotal,
    currency: order.currency ?? 'PKR',
    paymentMethod,
    paymentMethodTitle: order.payment_method_title || gateway?.title || '',
    paymentUrl: resolvePaymentUrl(order, paymentMethod),
    instructions,
    customerName,
    email: billing.email ?? '',
    phone: billing.phone ?? '',
    address,
    items,
    subtotal,
    shipping: parseAmount(order.shipping_total) ?? 0,
    shippingTitle:
      order.shipping_lines?.[0]?.method_title ||
      ((parseAmount(order.shipping_total) ?? 0) === 0
        ? 'Complimentary express shipping'
        : 'Express shipping'),
    note: order.customer_note ?? '',
    createdAt: order.date_created ?? '',
  };
}

async function fetchOrder(orderId: number): Promise<WooOrderRecord | null> {
  try {
    return await wooRest<WooOrderRecord>(`/orders/${orderId}`);
  } catch (error) {
    if (error instanceof WooApiError && error.status === 404) return null;
    throw error;
  }
}

export async function getOrderForCustomer(
  orderId: number,
  orderKey: string,
): Promise<OrderDetails | null> {
  if (!Number.isInteger(orderId) || orderId <= 0 || !orderKey) return null;
  const order = await fetchOrder(orderId);
  if (!order || resolveOrderKey(order) !== orderKey) return null;
  return buildOrderDetails(order);
}

export async function getOrderByEmail(
  orderId: number,
  email: string,
): Promise<OrderDetails | null> {
  if (!Number.isInteger(orderId) || orderId <= 0 || !email) return null;
  const order = await fetchOrder(orderId);
  if (!order) return null;
  const billingEmail = (order.billing?.email ?? '').trim().toLowerCase();
  if (!billingEmail || billingEmail !== email.trim().toLowerCase()) return null;
  return buildOrderDetails(order);
}
