import type { Metadata } from 'next';

import { AccountContent } from '@/components/account/AccountContent';

export const metadata: Metadata = {
  title: 'Your account',
  description: 'Review recent BEAU orders, look up an order and manage your saved pieces.',
};

export default function AccountPage() {
  return (
    <>
      <header className="shell pb-10 pt-12 lg:pb-14 lg:pt-16">
        <p className="eyebrow">Account</p>
        <h1 className="mt-4 text-display-lg">
          Your <em className="text-gold">account.</em>
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-taupe sm:text-base">
          No passwords to remember. Your bag, wishlist and recent orders stay on this device, and
          any order can be looked up with your order number and email.
        </p>
      </header>
      <AccountContent />
    </>
  );
}
