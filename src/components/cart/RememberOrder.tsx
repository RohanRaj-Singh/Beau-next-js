'use client';

import { useEffect } from 'react';

import { useOrders, type SavedOrder } from '@/lib/orders';

/** Stores a placed order on this device so it appears on the account page. */
export function RememberOrder({ order }: { order: SavedOrder }) {
  const remember = useOrders((state) => state.remember);

  useEffect(() => {
    remember(order);
  }, [remember, order]);

  return null;
}
