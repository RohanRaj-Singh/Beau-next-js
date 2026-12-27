'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { Bag, Heart, Menu, Search } from '@/components/ui/Icons';
import { NAV } from '@/data/site';
import { cartCount, useCart } from '@/lib/cart';
import { cn } from '@/lib/utils';
import { useMounted } from '@/lib/use-mounted';
import type { BeauProduct } from '@/lib/types';
import { useWishlist } from '@/lib/wishlist';

import { MobileMenu } from './MobileMenu';
import { SearchOverlay } from './SearchOverlay';

interface HeaderProps {
  products: BeauProduct[];
}

export function Header({ products }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const mounted = useMounted();
  const lines = useCart((state) => state.lines);
  const openCart = useCart((state) => state.open);
  const count = cartCount(lines);
  const wishlistCount = useWishlist((state) => state.items.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 border-b transition-all duration-500 ease-silk',
          scrolled
            ? 'border-espresso/10 bg-bone/90 backdrop-blur-md'
            : 'border-espresso/5 bg-bone/70 backdrop-blur-sm',
        )}
      >
        <div
          className={cn(
            'shell grid grid-cols-[1fr_auto_1fr] items-center transition-all duration-500 ease-silk',
            scrolled ? 'h-[4.2rem]' : 'h-20 lg:h-24',
          )}
        >
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="-ml-2 p-2 text-espresso"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          <Link
            href="/"
            aria-label="BEAU Natural Care home"
            className="justify-self-center lg:justify-self-start"
          >
            <Image
              src="/beau/brand/wordmark.png"
              alt="BEAU Natural Care"
              width={470}
              height={308}
              preload
              className="h-10 w-auto transition-all duration-500 sm:h-11 lg:h-12"
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 justify-self-center lg:flex">
            {NAV.map((item) => {
              const active = item.href.startsWith('/#')
                ? false
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    'link-underline text-[0.65rem] font-medium uppercase tracking-wide transition-colors hover:text-espresso',
                    active ? 'text-espresso' : 'text-taupe',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-end gap-0.5 sm:gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-2 text-espresso transition-colors hover:text-gold-deep"
              aria-label="Search"
            >
              <Search className="h-[1.15rem] w-[1.15rem]" />
            </button>

            <Link
              href="/wishlist"
              className="relative hidden p-2 text-espresso transition-colors hover:text-gold-deep sm:inline-flex"
              aria-label={
                mounted && wishlistCount > 0
                  ? `Wishlist, ${wishlistCount} saved`
                  : 'Wishlist'
              }
            >
              <Heart className="h-[1.15rem] w-[1.15rem]" />
              {mounted && wishlistCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 font-sans text-[0.5rem] font-medium leading-none text-cream">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              className="hidden p-2 text-espresso transition-colors hover:text-gold-deep sm:inline-flex"
              aria-label="Account"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.25}
                strokeLinecap="round"
                className="h-[1.15rem] w-[1.15rem]"
                aria-hidden
              >
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 20c.6-3.6 3.4-5.5 7-5.5s6.4 1.9 7 5.5" />
              </svg>
            </Link>

            <button
              type="button"
              onClick={openCart}
              className="relative p-2 text-espresso transition-colors hover:text-gold-deep"
              aria-label={mounted && count > 0 ? `Open bag, ${count} items` : 'Open bag'}
            >
              <Bag className="h-[1.15rem] w-[1.15rem]" />
              {mounted && count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 font-sans text-[0.5rem] font-medium leading-none text-cream">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} products={products} />
    </>
  );
}

