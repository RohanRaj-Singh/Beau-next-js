import type { Metadata } from 'next';
import Link from 'next/link';

import { ClearBagOnMount } from '@/components/cart/ClearBagOnMount';
import { RememberOrder } from '@/components/cart/RememberOrder';
import { ArrowRight, Check, Shield, WhatsApp } from '@/components/ui/Icons';
import type { OrderDetails } from '@/lib/checkout';
import { formatPrice } from '@/lib/utils';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';
import { getOrderForCustomer } from '@/lib/woo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Order received',
  robots: { index: false, follow: false },
};

const STATUS_LABELS: Record<string, string> = {
  pending: 'Order received',
  processing: 'Order confirmed',
  'on-hold': 'Awaiting payment',
  completed: 'Completed',
  cancelled: 'Cancelled',
  refunded: 'Refunded',
  failed: 'Payment failed',
};

function orderDate(iso?: string): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function whatsappHelpLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; key?: string }>;
}) {
  const { order: orderParam, key: orderKey = '' } = await searchParams;
  const orderId = Number(orderParam);
  const hasValidLookup = Number.isInteger(orderId) && orderId > 0 && Boolean(orderKey);

  let order: OrderDetails | null = null;
  let lookupUnreachable = false;
  if (hasValidLookup) {
    try {
      order = await getOrderForCustomer(orderId, orderKey);
    } catch {
      lookupUnreachable = true;
    }
  }

  if (!order) {
    return (
      <section className="shell flex min-h-[55vh] flex-col items-center justify-center py-20 text-center">
        {lookupUnreachable && <ClearBagOnMount />}
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-espresso text-cream">
          <Check className="h-5 w-5" />
        </span>
        <p className="eyebrow mt-6 text-gold-deep">Order received</p>
        <h1 className="mt-3 text-display-md">Thank you.</h1>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-taupe">
          {lookupUnreachable
            ? `We have received your order #${orderId}. If you would like an update at any time, message us on WhatsApp.`
            : 'We could not find this order. If you have just placed one, check your email or message us on WhatsApp and we will help.'}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/shop" className="btn-solid">
            Continue shopping <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={whatsappHelpLink('Hello BEAU, I would like help with my order.')}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            <WhatsApp className="h-4 w-4" /> WhatsApp us
          </a>
        </div>
      </section>
    );
  }

  const statusLabel = STATUS_LABELS[order.status] ?? 'Order received';
  const firstName = order.customerName.split(' ')[0];
  const created = orderDate(order.createdAt);
  const helpHref = whatsappHelpLink(
    `Hello BEAU, I have a question about order #${order.orderNumber}.`,
  );

  return (
    <section className="shell py-14 lg:py-20">
      <ClearBagOnMount />
      <RememberOrder
        order={{
          orderId: order.orderId,
          orderNumber: order.orderNumber,
          orderKey,
          total: order.total,
          currency: order.currency,
          createdAt: order.createdAt,
          itemCount: order.items.reduce((sum, item) => sum + item.quantity, 0),
        }}
      />
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-espresso text-cream">
            <Check className="h-5 w-5" />
          </span>
          <p className="eyebrow mt-6 text-gold-deep">{statusLabel}</p>
          <h1 className="mt-3 text-display-lg">
            Thank you{firstName ? <>, <em className="text-gold">{firstName}</em></> : ''}.
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-taupe sm:text-base">
            Order <span className="text-espresso">#{order.orderNumber}</span>
            {created ? ` · ${created}` : ''}. We have your ritual safely
            {order.email ? (
              <>
                {' '}
                and will be in touch at <span className="text-espresso">{order.email}</span>
              </>
            ) : null}
            .
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div>
            <p className="eyebrow">Your order</p>
            <ul className="mt-4 divide-y divide-espresso/10 border-y border-espresso/10">
              {order.items.map((item, index) => (
                <li
                  key={`${item.name}-${index}`}
                  className="flex items-baseline justify-between gap-4 py-4 text-sm"
                >
                  <span>
                    <span className="font-display text-lg">{item.name}</span>{' '}
                    <span className="text-taupe">× {item.quantity}</span>
                  </span>
                  <span className="shrink-0">{formatPrice(item.total, order.currency)}</span>
                </li>
              ))}
            </ul>
            <dl className="space-y-3 py-5 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-taupe">Subtotal</dt>
                <dd>{formatPrice(order.subtotal, order.currency)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-taupe">{order.shippingTitle || 'Shipping'}</dt>
                <dd>
                  {order.shipping === 0 ? (
                    <span className="text-[0.65rem] uppercase tracking-wide text-gold-deep">
                      Complimentary
                    </span>
                  ) : (
                    formatPrice(order.shipping, order.currency)
                  )}
                </dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-espresso/10 pt-4">
                <dt className="font-display text-xl">Total</dt>
                <dd className="font-display text-2xl">
                  {formatPrice(order.total, order.currency)}
                </dd>
              </div>
            </dl>
          </div>

          <aside className="space-y-8">
            <div className="bg-champagne/40 p-6">
              <p className="eyebrow text-gold-deep">Payment</p>
              <p className="mt-3 text-sm text-espresso">
                {order.paymentMethodTitle || 'Payment'}
              </p>
              {order.instructions && (
                <p className="mt-1 text-sm leading-relaxed text-taupe">{order.instructions}</p>
              )}
              {order.paymentUrl && (
                <>
                  <a href={order.paymentUrl} className="btn-gold mt-5 w-full">
                    Complete payment <ArrowRight className="h-4 w-4" />
                  </a>
                  <p className="mt-3 text-[0.6rem] leading-relaxed text-taupe/80">
                    You will be taken to our secure payment page.
                  </p>
                </>
              )}
            </div>

            <div>
              <p className="eyebrow">Delivering to</p>
              <address className="mt-3 text-sm not-italic leading-relaxed text-taupe">
                {order.customerName && (
                  <span className="block text-espresso">{order.customerName}</span>
                )}
                {order.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                {order.phone && <span className="block pt-2">{order.phone}</span>}
                {order.email && <span className="block">{order.email}</span>}
              </address>
            </div>

            {order.note && (
              <div>
                <p className="eyebrow">Your note</p>
                <p className="mt-3 text-sm leading-relaxed text-taupe">{order.note}</p>
              </div>
            )}
          </aside>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-espresso/10 pt-8 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/shop" className="btn-solid">
              Continue shopping <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/" className="btn-ghost">
              Back to home
            </Link>
          </div>
          <a
            href={helpHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[0.62rem] uppercase tracking-wide text-taupe transition-colors hover:text-espresso"
          >
            <WhatsApp className="h-4 w-4 text-gold-deep" /> Questions? Message us
          </a>
        </div>
        <p className="mt-8 flex items-center justify-center gap-2 text-[0.6rem] uppercase tracking-wide text-taupe/60">
          <Shield className="h-3.5 w-3.5" /> Your details stay private
        </p>
      </div>
    </section>
  );
}
