import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { BeauProduct } from '@/lib/types';

interface WishlistState {
  items: BeauProduct[];
  toggle: (product: BeauProduct) => void;
  remove: (id: number) => void;
  clear: () => void;
}

/** Wishlist saved on this device, alongside the bag. */
export const useWishlist = create<WishlistState>()(
  persist(
    (set) => ({
      items: [],
      toggle: (product) =>
        set((state) => ({
          items: state.items.some((item) => item.id === product.id)
            ? state.items.filter((item) => item.id !== product.id)
            : [...state.items, product],
        })),
      remove: (id) =>
        set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
      clear: () => set({ items: [] }),
    }),
    {
      name: 'beau-wishlist',
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export const wishlistCount = (items: BeauProduct[]): number => items.length;
