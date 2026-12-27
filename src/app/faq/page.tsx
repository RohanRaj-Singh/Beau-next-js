import type { Metadata } from 'next';
import Link from 'next/link';

import { Accordion } from '@/components/ui/Accordion';
import { ArrowRight, WhatsApp } from '@/components/ui/Icons';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Help & FAQ',
  description: 'Answers about orders, shipping, payment, returns and caring for your BEAU pieces.',
};

export default function FaqPage() {
  return (
    <>
      <header className="shell pb-10 pt-12 lg:pb-14 lg:pt-16">
        <p className="eyebrow">Help</p>
        <h1 className="mt-4 text-display-lg">
          Questions, <em className="text-gold">answered.</em>
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-taupe sm:text-base">
          Orders, delivery, payment and everything in between. If your question is not here,
          message the studio — we read everything.
        </p>
      </header>

      <section className="shell grid gap-12 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:pb-28">
        <Accordion
          items={[
            {
              title: 'How do I place an order?',
              content: (
                <p>
                  Add your pieces to the bag, open the bag and continue to checkout. Fill in your
                  delivery details and choose cash on delivery to place the order. You will see
                  an order number straight away.
                </p>
              ),
            },
            {
              title: 'What payment methods do you offer?',
              content: (
                <p>
                  Cash on delivery is available for every order across Pakistan. You pay the
                  courier when your parcel arrives — no card details are needed on the website.
                </p>
              ),
            },
            {
              title: 'How much is shipping?',
              content: (
                <p>
                  Express shipping is complimentary on orders of Rs 2,000 and above. Orders below
                  Rs 2,000 have a flat delivery fee of Rs 300. Orders are usually dispatched within
                  1–2 business days and delivered in 2–5 business days.
                </p>
              ),
            },
            {
              title: 'How do I track my order?',
              content: (
                <p>
                  Use your order number and the email you used at checkout on the{' '}
                  <Link href="/track-order" className="text-espresso underline underline-offset-4">
                    track your order
                  </Link>{' '}
                  page. Orders placed on this device also appear on your{' '}
                  <Link href="/account" className="text-espresso underline underline-offset-4">
                    account
                  </Link>{' '}
                  page.
                </p>
              ),
            },
            {
              title: 'Can I return or exchange a product?',
              content: (
                <p>
                  Yes — within 7 days of delivery, provided the product is unused, unopened and in
                  its original packaging. For hygiene reasons, opened skincare can only be returned
                  if it arrived damaged or incorrect. See our{' '}
                  <Link
                    href="/policies/shipping-returns"
                    className="text-espresso underline underline-offset-4"
                  >
                    Shipping &amp; Returns
                  </Link>{' '}
                  policy for the full details.
                </p>
              ),
            },
            {
              title: 'Do I need an account to order?',
              content: (
                <p>
                  No. Checkout is guest-friendly and no password is needed. Your bag, wishlist and
                  recent orders are saved in this browser on your device.
                </p>
              ),
            },
            {
              title: 'Can I review a product?',
              content: (
                <p>
                  Yes. Every product page has a review form and star rating. Reviews are published
                  once they have been approved by our team.
                </p>
              ),
            },
            {
              title: 'How do I contact BEAU?',
              content: (
                <p>
                  Message us on WhatsApp at +92 333 8889944, or use the{' '}
                  <Link href="/contact" className="text-espresso underline underline-offset-4">
                    contact page
                  </Link>
                  . We usually reply within two business days.
                </p>
              ),
            },
          ]}
        />

        <aside className="space-y-8">
          <div className="bg-champagne/45 p-7">
            <p className="eyebrow text-gold-deep">Still wondering?</p>
            <p className="mt-3 text-sm leading-relaxed text-taupe">
              Our studio is happy to help with product questions, orders and returns.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="btn-solid mt-6 w-full"
            >
              <WhatsApp className="h-4 w-4" /> Message us on WhatsApp
            </a>
          </div>

          <nav aria-label="Helpful pages" className="space-y-3">
            {[
              { label: 'Track your order', href: '/track-order' },
              { label: 'Your account', href: '/account' },
              { label: 'Shipping & returns', href: '/policies/shipping-returns' },
              { label: 'Contact us', href: '/contact' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="link-underline flex items-center justify-between border-b border-espresso/10 pb-3 text-sm text-taupe hover:text-espresso"
              >
                {link.label}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </nav>
        </aside>
      </section>
    </>
  );
}
