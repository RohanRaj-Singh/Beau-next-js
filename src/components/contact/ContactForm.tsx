'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

import { ArrowRight, Check } from '@/components/ui/Icons';

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const reduce = useReducedMotion();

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
            <p className="mt-6 font-display text-3xl">Thank you.</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-taupe">
              Your note is on its way to the BEAU studio. We usually reply within two business
              days.
            </p>
            <button type="button" onClick={() => setSent(false)} className="btn-ghost mt-8">
              Send another note
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            exit={reduce ? undefined : { opacity: 0 }}
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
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
              By sending this note you agree to our privacy policy. This storefront preview does
              not send email; the form is a demonstration of the experience.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
