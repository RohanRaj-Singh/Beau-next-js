import type { Metadata } from 'next';

import { WishlistContent } from '@/components/wishlist/WishlistContent';

export const metadata: Metadata = {
  title: 'Wishlist',
  description: 'Pieces you have saved from the BEAU collection.',
};

export default function WishlistPage() {
  return (
    <>
      <header className="shell pb-10 pt-12 lg:pb-14 lg:pt-16">
        <p className="eyebrow">Wishlist</p>
        <h1 className="mt-4 text-display-lg">
          Saved for <em className="text-gold">later.</em>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-taupe sm:text-base">
          A quiet shelf for the pieces you are considering. Saved on this device, ready when you
          are.
        </p>
      </header>
      <WishlistContent />
    </>
  );
}
