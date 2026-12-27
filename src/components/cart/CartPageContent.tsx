'use client';

import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, Bag, Close, Minus, Plus, WhatsApp } from '@/components/ui/Icons';
import { cartSubtotal, useCart } from '@/lib/cart';
import { calculateShipping, type ShippingPolicy } from '@/lib/shipping';
import { formatPrice } from '@/lib/utils';
import { useMounted } from '@/lib/use-mounted';
import { buildWhatsAppOrderLink } from '@/lib/whatsapp';

export function CartPageContent({ shipping }: { shipping: ShippingPolicy }) {
  const mounted = useMounted();
  const lines = useCart((state) => state.lines);
  const setQuantity = useCart((state) => state.setQuantity);
  const remove = useCart((state) => state.remove);
  const subtotal = cartSubtotal(lines);
  const shippingCost = calculateShipping(subtotal, shipping);
  const total = subtotal + shippingCost;
  const remaining = Math.max(0, shipping.freeThreshold - subtotal);
  const progress =
    shipping.freeThreshold > 0
      ? Math.min(100, (subtotal / shipping.freeThreshold) * 100)
      : 100;
  const whatsappHref = buildWhatsAppOrderLink(lines);

  if (!mounted) {
    return <div className="shell min-h-[40vh] py-16" aria-busy="true" />;
  }

  if (lines.length === 0) {
    return (
      <section className="shell flex min-h-[55vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-espresso/15 text-gold-deep">
          <Bag className="h-6 w-6" />
        </span>
        <h1 className="mt-6 text-display-md">Your bag is quiet.</h1>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-taupe">
          Nothing here yet. Find something slow, soft and good for your skin.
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
          <p className="eyebrow">Your selection</p>
          <h1 className="mt-3 text-display-lg">
            The <em className="text-gold">bag</em>
          </h1>
        </div>
        <Link href="/shop" className="btn-ghost pb-1 text-taupe">
          Continue shopping <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:items-start lg:gap-16">
        <ul className="divide-y divide-espresso/10 border-y border-espresso/10">
          {lines.map((line) => (
            <li key={line.id} className="flex gap-5 py-6 sm:gap-7">
              <Link
                href={`/product/${line.slug}`}
                className="relative h-32 w-24 shrink-0 overflow-hidden bg-champagne/40 sm:h-40 sm:w-32"
              >
                <Image src={line.image} alt={line.name} fill sizes="128px" className="object-cover" />
              </Link>

              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link
                      href={`/product/${line.slug}`}
                      className="font-display text-xl leading-tight sm:text-2xl"
                    >
                      {line.name}
                    </Link>
                    <p className="mt-1 text-[0.6rem] uppercase tracking-wide text-taupe">
                      {formatPrice(line.price)} each
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(line.id)}
                    className="p-1 text-taupe transition-colors hover:text-espresso"
                    aria-label={`Remove ${line.name}`}
                  >
                    <Close className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-auto flex items-end justify-between gap-4 pt-5">
                  <div className="flex items-center border border-espresso/15">
                    <button
                      type="button"
                      onClick={() => setQuantity(line.id, line.quantity - 1)}
                      className="p-2 text-taupe hover:text-espresso"
                      aria-label={`Decrease quantity of ${line.name}`}
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-7 text-center text-xs">{line.quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(line.id, line.quantity + 1)}
                      className="p-2 text-taupe hover:text-espresso"
                      aria-label={`Increase quantity of ${line.name}`}
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <p className="font-display text-xl">{formatPrice(line.price * line.quantity)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="bg-cream p-6 sm:p-8 lg:sticky lg:top-28">
          <p className="eyebrow">Order summary</p>

          <div className="mt-6">
            <div className="h-px w-full bg-espresso/15">
              <div
                className="h-px bg-gold transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-3 text-[0.65rem] leading-relaxed text-taupe">
              {remaining > 0
                ? `You are ${formatPrice(remaining)} away from complimentary express shipping. A flat ${formatPrice(shipping.flatRate)} delivery fee applies below that.`
                : 'Complimentary express shipping is on us.'}
            </p>
          </div>

          <dl className="mt-7 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-taupe">Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-taupe">Shipping</dt>
              <dd
                className={
                  shippingCost === 0
                    ? 'text-[0.65rem] uppercase tracking-wide text-gold-deep'
                    : undefined
                }
              >
                {shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-espresso/10 pt-4">
              <dt className="font-display text-xl">Total</dt>
              <dd className="font-display text-2xl">{formatPrice(total)}</dd>
            </div>
          </dl>

          <Link href="/checkout" className="btn-solid mt-6 w-full">
            Continue to checkout <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost mt-4 w-full justify-center text-taupe"
          >
            Order via WhatsApp <WhatsApp className="h-4 w-4" />
          </a>
          <p className="mt-4 text-[0.6rem] leading-relaxed text-taupe/70">
            Your bag is stored on this device. Delivery and payment are confirmed on the next
            step.
          </p>
        </aside>
      </div>
    </section>
  );
}
