import type { ShippingPolicy } from '@/lib/shipping';

export interface CheckoutItem {
  id: number;
  quantity: number;
}

export interface CheckoutAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  postcode: string;
}

export interface CheckoutPayload {
  items: CheckoutItem[];
  address: CheckoutAddress;
  note?: string;
  paymentMethod: string;
}

export interface PaymentMethod {
  id: string;
  title: string;
  description: string;
}

export interface CheckoutConfig {
  paymentMethods: PaymentMethod[];
  shipping: ShippingPolicy;
}

export interface CheckoutResult {
  orderId: number;
  orderNumber: string;
  orderKey: string;
  status: string;
  total: number;
  currency: string;
  paymentMethod: string;
  paymentMethodTitle: string;
  paymentUrl?: string;
  instructions: string;
}

export interface OrderLineSummary {
  name: string;
  quantity: number;
  total: number;
}

export interface OrderDetails {
  orderId: number;
  orderNumber: string;
  status: string;
  total: number;
  currency: string;
  paymentMethod: string;
  paymentMethodTitle: string;
  paymentUrl?: string;
  instructions: string;
  customerName: string;
  email: string;
  phone: string;
  address: string[];
  items: OrderLineSummary[];
  subtotal: number;
  shipping: number;
  shippingTitle: string;
  note: string;
  createdAt: string;
}

export const PK_PROVINCES = [
  { code: 'PB', label: 'Punjab' },
  { code: 'SD', label: 'Sindh' },
  { code: 'KP', label: 'Khyber Pakhtunkhwa' },
  { code: 'BA', label: 'Balochistan' },
  { code: 'IS', label: 'Islamabad' },
  { code: 'GB', label: 'Gilgit-Baltistan' },
  { code: 'JK', label: 'Azad Kashmir' },
] as const;

export function pakistanProvinceLabel(value: string): string {
  const wanted = value.trim().toLowerCase();
  const match = PK_PROVINCES.find(
    (province) =>
      province.code.toLowerCase() === wanted || province.label.toLowerCase() === wanted,
  );
  return match?.label ?? value;
}

const OFFLINE_PAYMENT_METHODS = new Set(['cod', 'bacs', 'cheque']);

/** Gateways that take payment on delivery or by bank transfer need no redirect. */
export function requiresPaymentRedirect(paymentMethod: string): boolean {
  return !OFFLINE_PAYMENT_METHODS.has(paymentMethod);
}

export type CheckoutValidation =
  | { ok: true; value: CheckoutPayload }
  | { ok: false; error: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[0-9+()\-\s]{7,20}$/;

function cleanText(value: unknown, maxLength: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function invalid(error: string): CheckoutValidation {
  return { ok: false, error };
}

/**
 * Validates and normalises a checkout request from the browser. Prices and
 * stock are never trusted from the client — those are re-read from WooCommerce.
 */
export function validateCheckoutPayload(input: unknown): CheckoutValidation {
  if (!input || typeof input !== 'object') return invalid('Invalid checkout request.');
  const raw = input as Record<string, unknown>;

  const rawItems = Array.isArray(raw.items) ? raw.items : [];
  if (rawItems.length === 0) return invalid('Your bag is empty.');
  if (rawItems.length > 50) return invalid('Your bag has too many items.');

  const items: CheckoutItem[] = [];
  const quantityById = new Map<number, number>();
  for (const entry of rawItems) {
    if (!entry || typeof entry !== 'object') return invalid('Your bag contains an invalid item.');
    const item = entry as Record<string, unknown>;
    const id = Number(item.id);
    const quantity = Number(item.quantity);
    if (!Number.isInteger(id) || id <= 0) return invalid('Your bag contains an invalid item.');
    if (!Number.isInteger(quantity) || quantity < 1) {
      return invalid('Each item needs a quantity of at least 1.');
    }
    const merged = (quantityById.get(id) ?? 0) + quantity;
    if (merged > 99) return invalid('Please reduce the quantity of a product.');
    quantityById.set(id, merged);
  }
  for (const [id, quantity] of quantityById) {
    items.push({ id, quantity });
  }

  const rawAddress =
    raw.address && typeof raw.address === 'object'
      ? (raw.address as Record<string, unknown>)
      : {};
  const address: CheckoutAddress = {
    firstName: cleanText(rawAddress.firstName, 80),
    lastName: cleanText(rawAddress.lastName, 80),
    email: cleanText(rawAddress.email, 160).toLowerCase(),
    phone: cleanText(rawAddress.phone, 40),
    address1: cleanText(rawAddress.address1, 200),
    address2: cleanText(rawAddress.address2, 200),
    city: cleanText(rawAddress.city, 100),
    state: cleanText(rawAddress.state, 100),
    postcode: cleanText(rawAddress.postcode, 20),
  };

  if (!address.firstName || !address.lastName) return invalid('Please add your full name.');
  if (!EMAIL_PATTERN.test(address.email)) return invalid('Please add a valid email address.');
  if (!PHONE_PATTERN.test(address.phone)) return invalid('Please add a valid phone number.');
  if (!address.address1) return invalid('Please add your street address.');
  if (!address.city) return invalid('Please add your city.');
  if (!address.state) return invalid('Please choose your province.');

  const paymentMethod = cleanText(raw.paymentMethod, 60);
  if (!paymentMethod) return invalid('Please choose a payment method.');

  return {
    ok: true,
    value: {
      items,
      address,
      note: cleanText(raw.note, 1000) || undefined,
      paymentMethod,
    },
  };
}
