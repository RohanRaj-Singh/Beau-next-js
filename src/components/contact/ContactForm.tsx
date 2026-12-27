'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';

import { ArrowRight, Check, WhatsApp } from '@/components/ui/Icons';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [waLink, setWaLink] = useState('');
  const reduce = useReducedMotion();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    const text = [
      'Hello BEAU!',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `About: ${subject}`,
      '',
      message,
    ].join('\n');

    const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    setWaLink(link);
    setSent(true);
    window.open(link, '_blank', 'noopener,noreferrer');
  }

  return (
    <div>
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="sent"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex min-h-[22rem] flex-col items-start justify-center"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-espresso text-cream">
              <Check className="h-5 w-5" />
            </span>
            <p className="mt-6 font-display text-3xl">One last step.</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-taupe">
              Your note is ready in WhatsApp. Send it to the BEAU studio and we will reply within
              two business days.
            </p>
            <a href={waLink} target="_blank" rel="noreferrer" className="btn-solid mt-7">
              Open WhatsApp <WhatsApp className="h-4 w-4" />
            </a>
            <button type="button" onClick={() => setSent(false)} className="btn-ghost mt-5">
              Send another note
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            exit={reduce ? undefined : { opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="text-[0.6rem] uppercase tracking-wide text-taupe"
                >
                  Name
                </label>
                <input id="contact-name" name="name" required className="field" placeholder="Your name" />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="text-[0.6rem] uppercase tracking-wide text-taupe"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  className="field"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="contact-subject"
                className="text-[0.6rem] uppercase tracking-wide text-taupe"
              >
                What is it about?
              </label>
              <select id="contact-subject" name="subject" className="field">
                <option>An order</option>
                <option>A product question</option>
                <option>Wholesale or press</option>
                <option>Something else</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="contact-message"
                className="text-[0.6rem] uppercase tracking-wide text-taupe"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                className="field resize-none"
                placeholder="Tell us a little…"
              />
            </div>
            <button type="submit" className="btn-solid !mt-8">
              Send your note <ArrowRight className="h-4 w-4" />
            </button>
            <p className="text-[0.6rem] leading-relaxed text-taupe/70">
              Your note opens in WhatsApp so we can reply personally. By sending it you agree to
              our{' '}
              <Link href="/policies/privacy" className="underline underline-offset-2 hover:text-espresso">
                privacy policy
              </Link>
              .
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
