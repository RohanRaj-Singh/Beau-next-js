import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SavedOrder {
  orderId: number;
  orderNumber: string;
  orderKey: string;
  total: number;
  currency: string;
  createdAt: string;
  itemCount: number;
}

interface OrdersState {
  orders: SavedOrder[];
  remember: (order: SavedOrder) => void;
  clear: () => void;
}

/** Orders placed from this device — powering the "no-password" account page. */
export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      remember: (order) =>
        set((state) => ({
          orders: [
            order,
            ...state.orders.filter((item) => item.orderId !== order.orderId),
          ].slice(0, 25),
        })),
      clear: () => set({ orders: [] }),
    }),
    {
      name: 'beau-orders',
      partialize: (state) => ({ orders: state.orders }),
    },
  ),
);
