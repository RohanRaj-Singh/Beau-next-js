import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import type { ReactNode } from 'react';

import { CartDrawer } from '@/components/layout/CartDrawer';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { SITE } from '@/data/site';
import { getProducts } from '@/lib/woo';

import './globals.css';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const sans = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Feel the natural beauty`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  keywords: ['BEAU', 'skincare', 'Pakistan', 'natural beauty', 'skincare routine'],
  openGraph: {
    title: `${SITE.name} — Feel the natural beauty`,
    description: SITE.description,
    type: 'website',
    images: ['/beau/brand/champagne-tile.png'],
  },
  icons: {
    icon: '/beau/brand/crest.png',
  },
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const products = await getProducts();

  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable}`}>
      <body className="grain">
        <Header products={products} />
        <main>{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
