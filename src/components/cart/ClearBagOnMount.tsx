'use client';

import { useEffect } from 'react';

import { useCart } from '@/lib/cart';

/** Empties the persisted bag once the customer lands on the confirmation page. */
export function ClearBagOnMount() {
  const clear = useCart((state) => state.clear);

  useEffect(() => {
    clear();
  }, [clear]);

  return null;
}
