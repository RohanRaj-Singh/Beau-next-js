'use client';

import Link from 'next/link';

import { ArrowRight, Bag, Heart } from '@/components/ui/Icons';
import { useOrders } from '@/lib/orders';
import { useMounted } from '@/lib/use-mounted';
import { formatPrice } from '@/lib/utils';

import { OrderLookupForm } from './OrderLookupForm';

function orderDate(iso: string): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function AccountContent() {
  const mounted = useMounted();
  const orders = useOrders((state) => state.orders);

  if (!mounted) {
    return <div className="shell min-h-[30vh] py-16" aria-busy="true" />;
  }

  return (
    <section className="shell pb-20 lg:pb-28">
      <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p className="eyebrow">Recent orders</p>
          <h2 className="mt-3 text-display-sm sm:text-display-md">
            On this <em className="text-gold">device</em>
          </h2>

          {orders.length === 0 ? (
            <div className="mt-8 flex flex-col items-center gap-4 bg-champagne/35 px-6 py-12 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-espresso/15 text-gold-deep">
                <Bag className="h-5 w-5" />
              </span>
              <p className="font-display text-2xl">No orders here yet.</p>
              <p className="max-w-xs text-sm leading-relaxed text-taupe">
                Orders you place from this device will appear here, ready to revisit any time.
              </p>
              <Link href="/shop" className="btn-solid mt-2">
                Explore the collection <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="mt-6 divide-y divide-espresso/10 border-y border-espresso/10">
              {orders.map((order) => {
                const href = order.orderKey
                  ? `/checkout/success?order=${order.orderId}&key=${encodeURIComponent(order.orderKey)}`
                  : '/track-order';
                return (
                  <li key={order.orderId} className="py-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <Link href={href} className="font-display text-2xl">
                          Order #{order.orderNumber}
                        </Link>
                        <p className="mt-1 text-[0.6rem] uppercase tracking-wide text-taupe">
                          {orderDate(order.createdAt) || 'Recent order'} · {order.itemCount}{' '}
                          {order.itemCount === 1 ? 'item' : 'items'} ·{' '}
                          {formatPrice(order.total, order.currency)}
                        </p>
                      </div>
                      <Link href={href} className="btn-ghost">
                        View order <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-espresso/10 pt-6">
            <Link href="/wishlist" className="btn-ghost">
              <Heart className="h-4 w-4" /> Wishlist
            </Link>
            <Link href="/track-order" className="btn-ghost">
              Track an order <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/faq" className="btn-ghost">
              Help &amp; FAQ <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <aside className="bg-cream p-6 sm:p-8">
          <p className="eyebrow">Find an order</p>
          <h2 className="mt-3 font-display text-2xl leading-tight sm:text-3xl">
            Look up any <em className="text-gold">order</em>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-taupe">
            Placed an order on another device? Enter your order number and the email you used at
            checkout to see its status.
          </p>
          <OrderLookupForm className="mt-6" />
        </aside>
      </div>
    </section>
  );
}
