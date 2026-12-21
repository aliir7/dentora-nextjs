'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useSyncExternalStore } from 'react';
import { products } from '@/features/storefront/data';
import type { CartLine, DeliveryId, calculateTotal } from './pricing';
export const orderStages = ['ثبت سفارش', 'آماده‌سازی', 'ارسال آزمایشی', 'تحویل آزمایشی'] as const;
export type Order = {
  id: string;
  createdAt: string;
  lines: CartLine[];
  address: string;
  method: DeliveryId;
  amounts: ReturnType<typeof calculateTotal>;
  coupon: string;
  stage: number;
};
type State = {
  favorites: string[];
  compare: string[];
  orders: Order[];
  toggleFavorite: (id: string) => void;
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  register: (order: Order) => void;
  advance: (id: string) => void;
};
const valid = (id: string) => products.some((p) => p.id === id);
export const useCommerce = create<State>()(
  persist(
    (set) => ({
      favorites: [],
      compare: [],
      orders: [],
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id)
            ? s.favorites.filter((x) => x !== id)
            : valid(id)
              ? [...s.favorites, id]
              : s.favorites,
        })),
      toggleCompare: (id) =>
        set((s) => ({
          compare: s.compare.includes(id)
            ? s.compare.filter((x) => x !== id)
            : valid(id) && s.compare.length < 3
              ? [...s.compare, id]
              : s.compare,
        })),
      clearCompare: () => set({ compare: [] }),
      register: (order) =>
        set((s) => (s.orders.some((o) => o.id === order.id) ? s : { orders: [order, ...s.orders] })),
      advance: (id) =>
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === id ? { ...o, stage: Math.min(orderStages.length - 1, o.stage + 1) } : o,
          ),
        })),
    }),
    { name: 'dentora-commerce' },
  ),
);
const subscribe = () => () => {};
export function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
