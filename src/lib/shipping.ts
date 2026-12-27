export interface ShippingPolicy {
  freeThreshold: number;
  flatRate: number;
  label: string;
}

/** The storefront's standing promise: complimentary express shipping over Rs 2,000. */
export const FREE_SHIPPING_THRESHOLD = 2000;

/** Fallback used only when WooCommerce shipping zones cannot be read. */
export const DEFAULT_SHIPPING_POLICY: ShippingPolicy = {
  freeThreshold: FREE_SHIPPING_THRESHOLD,
  flatRate: 250,
  label: 'Express shipping',
};

export function calculateShipping(
  subtotal: number,
  policy: ShippingPolicy = DEFAULT_SHIPPING_POLICY,
): number {
  return subtotal >= policy.freeThreshold ? 0 : policy.flatRate;
}
