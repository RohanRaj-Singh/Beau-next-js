import type { Metadata } from 'next';
import Link from 'next/link';

import { ContactForm } from '@/components/contact/ContactForm';
import { Accordion } from '@/components/ui/Accordion';
import { ArrowRight, WhatsApp } from '@/components/ui/Icons';
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with BEAU Natural Care for orders, products and press.',
};

export default function ContactPage() {
  return (
    <>
      <header className="shell pb-10 pt-12 lg:pb-14 lg:pt-16">
        <p className="eyebrow">Contact</p>
        <h1 className="mt-4 text-display-lg">
          Say <em className="text-gold">hello.</em>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-taupe sm:text-base">
          A question about a product, a note about an order, or a thought you want to share. We
          read everything.
        </p>
      </header>

      <section className="shell grid gap-14 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:pb-28">
        <ContactForm />

        <aside className="space-y-10">
          <div className="bg-champagne/45 p-7">
            <p className="eyebrow text-gold-deep">Order support</p>
            <p className="mt-3 text-sm leading-relaxed text-taupe">
              Have your order number ready and we can help faster. Track your order with your
              order number and email, or message the studio on WhatsApp.
            </p>
            <div className="mt-5 flex flex-col items-start gap-3">
              <Link href="/track-order" className="btn-ghost">
                Track your order <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <WhatsApp className="h-4 w-4" />WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </div>
          </div>

          <div id="shipping" className="scroll-mt-28">
            <p className="eyebrow mb-4">Shipping &amp; returns</p>
            <Accordion
              items={[
                {
                  title: 'Shipping',
                  content: (
                    <p>
                      Complimentary express shipping on orders over Rs 2,000. Orders below that
                      have a flat delivery fee of Rs 300. Orders are dispatched within 1–2
                      business days and usually arrive in 2–5 business days.
                    </p>
                  ),
                },
                {
                  title: 'Returns',
                  content: (
                    <p>
                      Easy returns within 7 days of delivery on unused, unopened products. See
                      our{' '}
                      <Link
                        href="/policies/shipping-returns"
                        className="text-espresso underline underline-offset-4"
                      >
                        Shipping &amp; Returns
                      </Link>{' '}
                      policy for the details.
                    </p>
                  ),
                },
                {
                  title: 'Order tracking',
                  content: (
                    <p>
                      Look up any order with your order number and the email used at checkout on
                      the{' '}
                      <Link
                        href="/track-order"
                        className="text-espresso underline underline-offset-4"
                      >
                        track your order
                      </Link>{' '}
                      page.
                    </p>
                  ),
                },
              ]}
            />
          </div>

          <div>
            <p className="eyebrow mb-3">More from BEAU</p>
            <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-taupe">
              <Link href="/journal" className="link-underline hover:text-espresso">
                The journal
              </Link>
              <Link href="/faq" className="link-underline hover:text-espresso">
                Help &amp; FAQ
              </Link>
              <Link href="/policies/privacy" className="link-underline hover:text-espresso">
                Privacy
              </Link>
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
