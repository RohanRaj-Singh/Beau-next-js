'use client';

import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

/** True only after hydration, for values that differ between server and client. */
export function useMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
