import type { Metadata } from 'next';
import Link from 'next/link';

import { OrderLookupForm } from '@/components/account/OrderLookupForm';
import { ArrowRight, WhatsApp } from '@/components/ui/Icons';
import { WHATSAPP_NUMBER } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Track your order',
  description: 'Look up a BEAU order with your order number and email address.',
};

export default function TrackOrderPage() {
  return (
    <>
      <header className="shell pb-10 pt-12 lg:pb-14 lg:pt-16">
        <p className="eyebrow">Order tracking</p>
        <h1 className="mt-4 text-display-lg">
          Where is my <em className="text-gold">order?</em>
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-taupe sm:text-base">
          Enter your order number and the email you used at checkout to see the latest status of
          your parcel.
        </p>
      </header>

      <section className="shell pb-20 lg:pb-28">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="max-w-xl">
            <OrderLookupForm />
          </div>

          <aside className="space-y-8 bg-champagne/35 p-6 sm:p-8">
            <div>
              <p className="eyebrow text-gold-deep">Need a hand?</p>
              <p className="mt-3 text-sm leading-relaxed text-taupe">
                Delivery across Pakistan usually takes 2–5 business days after dispatch. If you
                would like an update, message us with your order number.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <WhatsApp className="h-4 w-4" /> WhatsApp the studio
              </a>
              <Link href="/policies/shipping-returns" className="btn-ghost">
                Shipping &amp; returns <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
