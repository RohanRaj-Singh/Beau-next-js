'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect } from 'react';

import { Bag, Close, Minus, Plus, WhatsApp } from '@/components/ui/Icons';
import { cartCount, cartSubtotal, useCart } from '@/lib/cart';
import { EASE } from '@/lib/motion';
import { useBodyLock } from '@/lib/use-body-lock';
import { formatPrice } from '@/lib/utils';
import { buildWhatsAppOrderLink } from '@/lib/whatsapp';

export function CartDrawer() {
  const isOpen = useCart((state) => state.isOpen);
  const close = useCart((state) => state.close);
  const lines = useCart((state) => state.lines);
  const setQuantity = useCart((state) => state.setQuantity);
  const remove = useCart((state) => state.remove);
  const reduce = useReducedMotion();
  const subtotal = cartSubtotal(lines);
  const whatsappHref = buildWhatsAppOrderLink(lines);

  useBodyLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Close bag"
            className="fixed inset-0 z-[70] bg-espresso/35 backdrop-blur-[2px]"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={close}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-[75] flex w-full max-w-[26rem] flex-col bg-cream shadow-2xl"
            initial={reduce ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={reduce ? undefined : { x: '100%' }}
            transition={{ duration: 0.6, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
          >
            <div className="flex items-center justify-between border-b border-espresso/10 px-6 py-5">
              <p className="eyebrow">
                Your bag{' '}
                {lines.length > 0 && <span className="text-espresso">({cartCount(lines)})</span>}
              </p>
              <button
                type="button"
                onClick={close}
                className="p-1.5 text-espresso transition-colors hover:text-gold-deep"
                aria-label="Close bag"
              >
                <Close className="h-5 w-5" />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-espresso/15 text-gold-deep">
                  <Bag className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display text-2xl">Your bag is quiet.</p>
                  <p className="mt-2 text-sm leading-relaxed text-taupe">
                    Fill it with something slow, soft and good for your skin.
                  </p>
                </div>
                <Link href="/shop" onClick={close} className="btn-outline">
                  Explore the collection
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-espresso/10 overflow-y-auto px-6">
                  {lines.map((line) => (
                    <li key={line.id} className="flex gap-4 py-6">
                      <Link
                        href={`/product/${line.slug}`}
                        onClick={close}
                        className="relative h-28 w-20 shrink-0 overflow-hidden bg-champagne/40"
                      >
                        <Image
                          src={line.image}
                          alt={line.name}
                          fill
                          sizes="88px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <Link
                            href={`/product/${line.slug}`}
                            onClick={close}
                            className="font-display text-lg leading-snug"
                          >
                            {line.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => remove(line.id)}
                            className="p-1 text-taupe transition-colors hover:text-espresso"
                            aria-label={`Remove ${line.name}`}
                          >
                            <Close className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-taupe">{formatPrice(line.price)}</p>
                        <div className="mt-auto flex items-center justify-between pt-3">
                          <div className="flex items-center border border-espresso/15">
                            <button
                              type="button"
                              onClick={() => setQuantity(line.id, line.quantity - 1)}
                              className="p-1.5 text-taupe hover:text-espresso"
                              aria-label={`Decrease quantity of ${line.name}`}
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-6 text-center text-xs">{line.quantity}</span>
                            <button
                              type="button"
                              onClick={() => setQuantity(line.id, line.quantity + 1)}
                              className="p-1.5 text-taupe hover:text-espresso"
                              aria-label={`Increase quantity of ${line.name}`}
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm">
                            {formatPrice(line.price * line.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-espresso/10 px-6 py-6">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow">Subtotal</span>
                    <span className="font-display text-2xl">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-taupe">
                    Complimentary express shipping over Rs 2,000. This preview bag is kept on
                    your device; checkout continues on WhatsApp.
                  </p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-solid mt-5 w-full"
                  >
                    Checkout on WhatsApp <WhatsApp className="h-4 w-4" />
                  </a>
                  <button type="button" onClick={close} className="btn-ghost mt-4 w-full justify-center">
                    Continue shopping
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
