'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';

import { Close } from '@/components/ui/Icons';
import { NAV } from '@/data/site';
import { useBodyLock } from '@/lib/use-body-lock';
import { EASE } from '@/lib/motion';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const categories = ['Serums', 'Cleansers', 'Moisturisers', 'Body', 'Sets'];

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const reduce = useReducedMotion();
  useBodyLock(open);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col bg-bone lg:hidden"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="shell flex items-center justify-between py-6">
            <span className="eyebrow">Menu</span>
            <button
              type="button"
              onClick={onClose}
              className="p-2"
              aria-label="Close menu"
            >
              <Close className="h-6 w-6" />
            </button>
          </div>

          <nav className="shell flex flex-1 flex-col justify-between overflow-y-auto pb-8">
            <ul className="mt-6">
              {NAV.map((item, index) => (
                <motion.li
                  key={item.label}
                  initial={reduce ? false : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.08 + index * 0.06 }}
                  className="border-b border-espresso/10"
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="flex items-baseline justify-between py-5 font-display text-4xl"
                  >
                    {item.label}
                    <span className="font-sans text-[0.6rem] tracking-wide text-taupe">
                      0{index + 1}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="mt-10">
              <p className="eyebrow mb-4">Shop by ritual</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Link
                    key={category}
                    href={`/shop?category=${category}`}
                    onClick={onClose}
                    className="border border-espresso/15 px-4 py-2 text-[0.65rem] uppercase tracking-wide text-taupe transition-colors hover:border-espresso hover:text-espresso"
                  >
                    {category}
                  </Link>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-espresso/10 pt-5">
                <Link
                  href="/account"
                  onClick={onClose}
                  className="text-[0.65rem] uppercase tracking-wide text-taupe"
                >
                  Account
                </Link>
                <Link
                  href="/wishlist"
                  onClick={onClose}
                  className="text-[0.65rem] uppercase tracking-wide text-taupe"
                >
                  Wishlist
                </Link>
                <Link
                  href="/track-order"
                  onClick={onClose}
                  className="text-[0.65rem] uppercase tracking-wide text-taupe"
                >
                  Track order
                </Link>
                <Link
                  href="/faq"
                  onClick={onClose}
                  className="text-[0.65rem] uppercase tracking-wide text-taupe"
                >
                  FAQ
                </Link>
              </div>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
