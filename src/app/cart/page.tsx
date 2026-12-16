import type { Metadata } from 'next';

import { CartPageContent } from '@/components/cart/CartPageContent';

export const metadata: Metadata = {
  title: 'Your bag',
};

export default function CartPage() {
  return <CartPageContent />;
}
