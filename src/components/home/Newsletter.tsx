'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { useState } from 'react';

import { ArrowRight, Check } from '@/components/ui/Icons';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [waLink, setWaLink] = useState('');
  const reduce = useReducedMotion();

  return (
    <section className="shell pb-20 pt-4 lg:pb-28">
      <div className="relative overflow-hidden bg-gradient-to-br from-champagne via-blush/70 to-champagne px-6 py-16 text-center sm:px-12 lg:py-24">
        <Image
          src="/beau/brand/crest.png"
          alt=""
          width={600}
          height={600}
          className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 opacity-[0.14] sm:h-64 sm:w-64"
          aria-hidden
        />
        <p className="eyebrow text-gold-deep">The inner circle</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-display-md">
          Ten percent off,
          <br />
          and a little less <em className="text-gold-deep">noise.</em>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-taupe">
          New arrivals, quiet offers and notes from the BEAU studio. Join once and take 10% off
          your first order.
        </p>

        <div className="mx-auto mt-9 max-w-md">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="done"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center gap-3"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-espresso text-cream">
                  <Check className="h-5 w-5" />
                </span>
                <p className="font-display text-2xl">One last step.</p>
                <p className="text-xs text-taupe">
                  Confirm your place on the list in WhatsApp and we&apos;ll send your welcome code.
                </p>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-solid mt-2"
                >
                  Open WhatsApp <ArrowRight className="h-4 w-4" />
                </a>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!email.includes('@')) return;
                  const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hello BEAU! Please add me to the BEAU inner circle — my email is ${email.trim()}.`,
                  )}`;
                  setWaLink(link);
                  setDone(true);
                  window.open(link, '_blank', 'noopener,noreferrer');
                }}
                className="flex items-center gap-3 border-b border-espresso/30"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-transparent py-4 text-sm placeholder:text-taupe/70 focus:outline-none"
                />
                <button
                  type="submit"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-espresso text-cream transition-colors hover:bg-gold-deep"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
          <p className="mt-4 text-[0.55rem] uppercase tracking-wide text-taupe/60">
            No noise, ever. Unsubscribe whenever.
          </p>
        </div>
      </div>
    </section>
  );
}
