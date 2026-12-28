'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';

import { ArrowRight, Bag, Shield, WhatsApp } from '@/components/ui/Icons';
import { cartSubtotal, useCart } from '@/lib/cart';
import { PK_PROVINCES, type CheckoutConfig, type CheckoutResult } from '@/lib/checkout';
import { calculateShipping } from '@/lib/shipping';
import { useMounted } from '@/lib/use-mounted';
import { cn, formatPrice } from '@/lib/utils';
import { buildWhatsAppOrderLink } from '@/lib/whatsapp';

interface AddressState {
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

const EMPTY_ADDRESS: AddressState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address1: '',
  address2: '',
  city: '',
  state: '',
  postcode: '',
};

const labelClass = 'block text-[0.6rem] uppercase tracking-wide text-taupe';

export function CheckoutForm({ config }: { config: CheckoutConfig }) {
  const mounted = useMounted();
  const router = useRouter();
  const lines = useCart((state) => state.lines);

  const [address, setAddress] = useState<AddressState>(EMPTY_ADDRESS);
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(
    config.paymentMethods[0]?.id ?? 'cod',
  );
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const subtotal = cartSubtotal(lines);
  const shipping = calculateShipping(subtotal, config.shipping);
  const total = subtotal + shipping;
  const freeThreshold = config.shipping.freeThreshold;
  const remaining = Math.max(0, freeThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeThreshold) * 100);
  const whatsappHref = buildWhatsAppOrderLink(lines, note);

  const updateAddress = (field: keyof AddressState, value: string) => {
    setAddress((current) => ({ ...current, [field]: value }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || lines.length === 0) return;

    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: lines.map((line) => ({ id: line.id, quantity: line.quantity })),
          address,
          note: note.trim() || undefined,
          paymentMethod,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { order?: CheckoutResult; error?: string }
        | null;

      if (!response.ok || !data?.order) {
        throw new Error(
          data?.error ?? 'We could not place your order right now. Please try again.',
        );
      }

      const orderKey = encodeURIComponent(data.order.orderKey ?? '');
      router.push(`/checkout/success?order=${data.order.orderId}&key=${orderKey}`);
    } catch (caught) {
      const message =
        caught instanceof Error &&
        caught.message &&
        !/fetch|network/i.test(caught.message)
          ? caught.message
          : 'We could not reach the checkout. Check your connection and try again.';
      setError(message);
      setSubmitting(false);
    }
  }

  if (!mounted) {
    return (
      <section className="shell py-12 lg:py-16">
        <div>
          <p className="eyebrow">Checkout</p>
          <h1 className="mt-3 text-display-lg">
            Almost <em className="text-gold">yours.</em>
          </h1>
        </div>
        <div className="mt-10 min-h-[30vh]" aria-busy="true" />
      </section>
    );
  }

  if (lines.length === 0) {
    return (
      <section className="shell flex min-h-[55vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-espresso/15 text-gold-deep">
          <Bag className="h-6 w-6" />
        </span>
        <h1 className="mt-6 text-display-md">Your bag is quiet.</h1>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-taupe">
          Nothing to check out yet. Find something slow, soft and good for your skin.
        </p>
        <Link href="/shop" className="btn-solid mt-8">
          Explore the collection <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    );
  }

  return (
    <section className="shell py-12 lg:py-16">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Checkout</p>
          <h1 className="mt-3 text-display-lg">
            Almost <em className="text-gold">yours.</em>
          </h1>
        </div>
        <Link href="/shop" className="btn-ghost pb-1 text-taupe">
          Continue shopping <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:items-start lg:gap-16">
        <form id="checkout-form" onSubmit={handleSubmit} className="min-w-0">
          <fieldset
            disabled={submitting}
            className="space-y-12 transition-opacity duration-300 disabled:opacity-60"
          >
            <div>
              <div className="flex items-baseline gap-3 border-b border-espresso/10 pb-4">
                <span className="font-display text-xl italic text-gold">01</span>
                <h2 className="font-display text-2xl leading-none">Contact</h2>
              </div>
              <div className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="checkout-email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="checkout-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={address.email}
                    onChange={(event) => updateAddress('email', event.target.value)}
                    className="field"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    id="checkout-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    value={address.phone}
                    onChange={(event) => updateAddress('phone', event.target.value)}
                    className="field"
                    placeholder="03xx xxxxxxx"
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-baseline gap-3 border-b border-espresso/10 pb-4">
                <span className="font-display text-xl italic text-gold">02</span>
                <h2 className="font-display text-2xl leading-none">Delivery</h2>
              </div>
              <div className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="checkout-first-name" className={labelClass}>
                    First name
                  </label>
                  <input
                    id="checkout-first-name"
                    name="given-name"
                    required
                    autoComplete="given-name"
                    value={address.firstName}
                    onChange={(event) => updateAddress('firstName', event.target.value)}
                    className="field"
                    placeholder="First name"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-last-name" className={labelClass}>
                    Last name
                  </label>
                  <input
                    id="checkout-last-name"
                    name="family-name"
                    required
                    autoComplete="family-name"
                    value={address.lastName}
                    onChange={(event) => updateAddress('lastName', event.target.value)}
                    className="field"
                    placeholder="Last name"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="checkout-address1" className={labelClass}>
                    Street address
                  </label>
                  <input
                    id="checkout-address1"
                    name="address1"
                    required
                    autoComplete="address-line1"
                    value={address.address1}
                    onChange={(event) => updateAddress('address1', event.target.value)}
                    className="field"
                    placeholder="House, street, area"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="checkout-address2" className={labelClass}>
                    Apartment, suite or landmark (optional)
                  </label>
                  <input
                    id="checkout-address2"
                    name="address2"
                    autoComplete="address-line2"
                    value={address.address2}
                    onChange={(event) => updateAddress('address2', event.target.value)}
                    className="field"
                    placeholder="Optional"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-city" className={labelClass}>
                    City
                  </label>
                  <input
                    id="checkout-city"
                    name="city"
                    required
                    autoComplete="address-level2"
                    value={address.city}
                    onChange={(event) => updateAddress('city', event.target.value)}
                    className="field"
                    placeholder="Lahore"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-state" className={labelClass}>
                    Province
                  </label>
                  <select
                    id="checkout-state"
                    name="state"
                    required
                    autoComplete="address-level1"
                    value={address.state}
                    onChange={(event) => updateAddress('state', event.target.value)}
                    className="field"
                  >
                    <option value="" disabled>
                      Select province
                    </option>
                    {PK_PROVINCES.map((province) => (
                      <option key={province.code} value={province.code}>
                        {province.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="checkout-postcode" className={labelClass}>
                    Postal code (optional)
                  </label>
                  <input
                    id="checkout-postcode"
                    name="postcode"
                    autoComplete="postal-code"
                    inputMode="numeric"
                    value={address.postcode}
                    onChange={(event) => updateAddress('postcode', event.target.value)}
                    className="field"
                    placeholder="e.g. 54000"
                  />
                </div>
                <div>
                  <span className={labelClass}>Country</span>
                  <p className="border-b border-espresso/20 py-4 text-sm">Pakistan</p>
                </div>
                <div>
                  <label htmlFor="checkout-note" className={labelClass}>
                    A note for your order (optional)
                  </label>
                  <textarea
                    id="checkout-note"
                    name="note"
                    rows={2}
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    className="field resize-none"
                    placeholder="Delivery preferences, gift note…"
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-baseline gap-3 border-b border-espresso/10 pb-4">
                <span className="font-display text-xl italic text-gold">03</span>
                <h2 className="font-display text-2xl leading-none">Payment</h2>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-taupe">
                Choose how you would like to pay. Orders are placed securely.
              </p>
              <div className="mt-5 space-y-3" role="radiogroup" aria-label="Payment method">
                {config.paymentMethods.map((method) => {
                  const selected = paymentMethod === method.id;
                  return (
                    <label
                      key={method.id}
                      className={cn(
                        'flex cursor-pointer items-start gap-4 border px-5 py-4 transition-colors duration-300',
                        selected
                          ? 'border-espresso bg-cream'
                          : 'border-espresso/15 hover:border-espresso/40',
                      )}
                    >
                      <input
                        type="radio"
                        name="payment-method"
                        value={method.id}
                        checked={selected}
                        onChange={() => setPaymentMethod(method.id)}
                        className="mt-1 h-3.5 w-3.5 accent-gold-deep"
                      />
                      <span className="min-w-0">
                        <span className="block text-[0.68rem] font-medium uppercase tracking-wide text-espresso">
                          {method.title}
                        </span>
                        {method.description && (
                          <span className="mt-1 block text-xs leading-relaxed text-taupe">
                            {method.description}
                          </span>
                        )}
                      </span>
                    </label>
                  );
                })}
              </div>
              <div className="mt-6 flex items-center gap-2 text-[0.6rem] uppercase tracking-wide text-taupe">
                <Shield className="h-4 w-4 text-gold-deep" /> Secure checkout · your details stay
                private
              </div>
            </div>
          </fieldset>
        </form>

        <aside className="bg-cream p-6 sm:p-8 lg:sticky lg:top-28">
          <div className="flex items-center justify-between">
            <p className="eyebrow">Order summary</p>
            <Link
              href="/cart"
              className="text-[0.6rem] uppercase tracking-wide text-taupe underline-offset-4 hover:text-espresso hover:underline"
            >
              Edit bag
            </Link>
          </div>

          <ul className="mt-5 space-y-4 border-t border-espresso/10 pt-5">
            {lines.map((line) => (
              <li key={line.id} className="flex gap-3">
                <Link
                  href={`/product/${line.slug}`}
                  className="relative h-20 w-16 shrink-0 overflow-hidden bg-champagne/40"
                >
                  <Image
                    src={line.image}
                    alt={line.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-display text-base leading-tight">{line.name}</p>
                    <p className="mt-1 text-[0.6rem] uppercase tracking-wide text-taupe">
                      Qty {line.quantity}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm">
                    {formatPrice(line.price * line.quantity)}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <div className="h-px w-full bg-espresso/15">
              <div
                className="h-px bg-gold transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-3 text-[0.65rem] leading-relaxed text-taupe">
              {remaining > 0
                ? `You are ${formatPrice(remaining)} away from complimentary express shipping.`
                : 'Complimentary express shipping is on us.'}
            </p>
          </div>

          <dl className="mt-6 space-y-3 border-t border-espresso/10 pt-5 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-taupe">Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-taupe">Shipping</dt>
              <dd
                className={
                  shipping === 0
                    ? 'text-[0.65rem] uppercase tracking-wide text-gold-deep'
                    : undefined
                }
              >
                {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-espresso/10 pt-4">
              <dt className="font-display text-xl">Total</dt>
              <dd className="font-display text-2xl">{formatPrice(total)}</dd>
            </div>
          </dl>

          {error && (
            <div
              role="alert"
              className="mt-5 border border-[#a64b3c]/30 bg-[#a64b3c]/5 px-4 py-3 text-xs leading-relaxed text-[#7a2e22]"
            >
              <p>{error}</p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-[0.62rem] font-medium uppercase tracking-wide text-espresso underline underline-offset-4"
              >
                Order on WhatsApp instead <WhatsApp className="h-3.5 w-3.5" />
              </a>
            </div>
          )}

          <button
            type="submit"
            form="checkout-form"
            disabled={submitting}
            aria-busy={submitting}
            className="btn-solid mt-6 w-full disabled:cursor-wait disabled:opacity-80"
          >
            {submitting ? (
              <>
                <span
                  className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream"
                  aria-hidden
                />
                Placing your order…
              </>
            ) : (
              <>
                Place order · {formatPrice(total)} <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
          {submitting && (
            <p
              role="status"
              className="mt-3 text-center text-[0.6rem] uppercase tracking-wide text-taupe"
            >
              Confirming your order with BEAU — please keep this page open.
            </p>
          )}

          <p className="mt-4 text-[0.6rem] leading-relaxed text-taupe/70">
            By placing this order you agree to our{' '}
            <Link
              href="/policies/terms"
              className="underline underline-offset-2 hover:text-espresso"
            >
              terms
            </Link>{' '}
            and{' '}
            <Link
              href="/policies/privacy"
              className="underline underline-offset-2 hover:text-espresso"
            >
              privacy policy
            </Link>
            .
          </p>
        </aside>
      </div>
    </section>
  );
}
