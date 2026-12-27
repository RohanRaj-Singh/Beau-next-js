import type { Metadata } from 'next';

import { CartPageContent } from '@/components/cart/CartPageContent';
import { getShippingPolicy } from '@/lib/woo';

export const metadata: Metadata = {
  title: 'Your bag',
};

export default async function CartPage() {
  const shipping = await getShippingPolicy();

  return <CartPageContent shipping={shipping} />;
}
