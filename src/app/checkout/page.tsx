import type { Metadata } from 'next';

import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import { getCheckoutConfig } from '@/lib/woo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Complete your BEAU Natural Care order.',
};

export default async function CheckoutPage() {
  const config = await getCheckoutConfig();

  return <CheckoutForm config={config} />;
}
