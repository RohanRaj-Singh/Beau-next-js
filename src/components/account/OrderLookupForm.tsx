'use client';

import { useState, type FormEvent } from 'react';

import { ArrowRight, WhatsApp } from '@/components/ui/Icons';
import type { OrderDetails } from '@/lib/checkout';
import { formatPrice } from '@/lib/utils';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';

const STATUS_LABELS: Record<string, string> = {
  pending: 'Order received',
  processing: 'Order confirmed',
  'on-hold': 'Awaiting payment',
  completed: 'Completed',
  cancelled: 'Cancelled',
  refunded: 'Refunded',
  failed: 'Payment failed',
};

const labelClass = 'block text-[0.6rem] uppercase tracking-wide text-taupe';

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

export function OrderLookupForm({ className }: { className?: string }) {
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<OrderDetails | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setError(null);
    setOrder(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/orders/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order: orderNumber, email }),
      });
      const data = (await response.json().catch(() => null)) as
        | { order?: OrderDetails; error?: string }
        | null;
      if (!response.ok || !data?.order) {
        throw new Error(data?.error ?? 'We could not find that order.');
      }
      setOrder(data.order);
    } catch (caught) {
      const message =
        caught instanceof Error && caught.message && !/fetch|network/i.test(caught.message)
          ? caught.message
          : 'We could not reach order tracking. Please try again.';
      setError(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={className}>
      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="grid gap-x-6 sm:grid-cols-2">
          <div>
            <label htmlFor="lookup-order" className={labelClass}>
              Order number
            </label>
            <input
              id="lookup-order"
              name="order"
              required
              inputMode="numeric"
              value={orderNumber}
              onChange={(event) => setOrderNumber(event.target.value)}
              className="field"
              placeholder="e.g. 787"
            />
          </div>
          <div>
            <label htmlFor="lookup-email" className={labelClass}>
              Email used at checkout
            </label>
            <input
              id="lookup-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="field"
              placeholder="you@example.com"
            />
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="mt-4 border border-[#a64b3c]/30 bg-[#a64b3c]/5 px-4 py-3 text-xs leading-relaxed text-[#7a2e22]"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="btn-solid mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            'Looking up your order…'
          ) : (
            <>
              Find my order <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      {order && (
        <div className="mt-8 border-t border-espresso/10 pt-6" aria-live="polite">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-display text-2xl">Order #{order.orderNumber}</p>
            <span className="bg-champagne/60 px-2.5 py-1 text-[0.55rem] uppercase tracking-wide text-gold-deep">
              {STATUS_LABELS[order.status] ?? order.status}
            </span>
          </div>
          {order.createdAt && (
            <p className="mt-1 text-[0.6rem] uppercase tracking-wide text-taupe">
              {orderDate(order.createdAt)}
            </p>
          )}

          <ul className="mt-4 divide-y divide-espresso/10 border-y border-espresso/10">
            {order.items.map((item, index) => (
              <li
                key={`${item.name}-${index}`}
                className="flex items-baseline justify-between gap-4 py-3 text-sm"
              >
                <span>
                  {item.name} <span className="text-taupe">× {item.quantity}</span>
                </span>
                <span className="shrink-0">{formatPrice(item.total, order.currency)}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-taupe">Subtotal</dt>
              <dd>{formatPrice(order.subtotal, order.currency)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-taupe">{order.shippingTitle || 'Shipping'}</dt>
              <dd>
                {order.shipping === 0
                  ? 'Complimentary'
                  : formatPrice(order.shipping, order.currency)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-espresso/10 pt-3">
              <dt className="font-display text-lg">Total</dt>
              <dd className="font-display text-xl">
                {formatPrice(order.total, order.currency)}
              </dd>
            </div>
          </dl>

          <div className="mt-5 space-y-1 text-sm leading-relaxed text-taupe">
            <p>
              Payment:{' '}
              <span className="text-espresso">
                {order.paymentMethodTitle || 'Cash on delivery'}
              </span>
              {order.instructions ? ` — ${order.instructions}` : ''}
            </p>
            {order.address.length > 0 && (
              <p>
                Delivering to:{' '}
                <span className="text-espresso">{order.address.join(', ')}</span>
              </p>
            )}
          </div>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              `Hello BEAU, I have a question about order #${order.orderNumber}.`,
            )}`}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost mt-5"
          >
            <WhatsApp className="h-4 w-4" /> Ask about this order
          </a>
        </div>
      )}
    </div>
  );
}
