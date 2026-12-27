import Image from 'next/image';
import Link from 'next/link';

import { WhatsApp } from '@/components/ui/Icons';
import { FOOTER_LINKS } from '@/data/site';
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '@/lib/whatsapp';

const columns = [
  { title: 'Shop', links: FOOTER_LINKS.shop },
  { title: 'Help', links: FOOTER_LINKS.help },
  { title: 'About', links: FOOTER_LINKS.about },
];

export function Footer() {
  return (
    <footer className="bg-espresso text-cream">
      <div className="shell py-16 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1.6fr] lg:gap-20">
          <div>
            <Image
              src="/beau/brand/crest.png"
              alt="BEAU crest"
              width={600}
              height={600}
              className="h-16 w-16 object-contain"
            />
            <p className="mt-7 max-w-xs font-display text-3xl leading-tight sm:text-4xl">
              Feel the natural beauty.
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/55">
              Clean, skin-centric care made for slow mornings, long evenings and the skin you
              live in.
            </p>
            <div className="mt-8">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-[0.6rem] uppercase tracking-wide text-cream/70 transition-colors hover:border-gold hover:text-gold"
              >
                <WhatsApp className="h-3.5 w-3.5" /> {WHATSAPP_DISPLAY}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="text-[0.6rem] font-medium uppercase tracking-luxe text-gold">
                  {column.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-cream/60 transition-colors hover:text-cream"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream/15 pt-6 text-[0.6rem] uppercase tracking-wide text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 BEAU Natural Care. All rights reserved.</p>
          <p className="order-3 sm:order-2">Dermatologically tested · 7-day easy returns</p>
          <div className="order-2 flex gap-5 sm:order-3">
            <Link href="/policies/privacy" className="hover:text-cream">
              Privacy
            </Link>
            <Link href="/policies/terms" className="hover:text-cream">
              Terms
            </Link>
            <Link href="/policies/shipping-returns" className="hover:text-cream">
              Returns
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
