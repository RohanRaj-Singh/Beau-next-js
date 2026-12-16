import type { Metadata } from 'next';

import { ContactForm } from '@/components/contact/ContactForm';
import { Accordion } from '@/components/ui/Accordion';
import { ArrowUpRight } from '@/components/ui/Icons';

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
              Have your order number ready and we can help faster. For account, wishlist or
              checkout questions, the original store is the quickest route.
            </p>
            <a
              href="https://beau.pk/contact-us/"
              target="_blank"
              rel="noreferrer"
              className="btn-ghost mt-5"
            >
              Visit beau.pk support <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div id="shipping" className="scroll-mt-28">
            <p className="eyebrow mb-4">Shipping & returns</p>
            <Accordion
              items={[
                {
                  title: 'Shipping',
                  content: (
                    <p>
                      Complimentary express shipping on orders over Rs 2,000. Orders below that
                      are charged at checkout.
                    </p>
                  ),
                },
                {
                  title: 'Returns',
                  content: <p>Easy returns within 7 days of the purchase date.</p>,
                },
                {
                  title: 'Order tracking',
                  content: (
                    <p>
                      Track an existing order in your account.
                      <a
                        href="https://beau.pk/my-account/"
                        className="ml-1 text-espresso underline underline-offset-4"
                      >
                        Open my account
                      </a>
                    </p>
                  ),
                },
              ]}
            />
          </div>

          <div>
            <p className="eyebrow mb-3">Follow along</p>
            <div className="flex gap-4 text-sm text-taupe">
              <a href="https://beau.pk" className="link-underline hover:text-espresso">
                Instagram
              </a>
              <a href="https://beau.pk" className="link-underline hover:text-espresso">
                Facebook
              </a>
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
