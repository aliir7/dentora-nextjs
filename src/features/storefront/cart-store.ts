'use client';
import { cartLines } from '@/features/commerce/pricing';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type CartState = {
  quantities: Record<string, number>;
  add: (id: string, amount?: number) => void;
  clear: () => void;
  remove: (id: string) => void;
  decrease: (id: string) => void;
};
export const useCart = create<CartState>()(
  persist(
    (set) => ({
      quantities: {},
      clear: () => set({ quantities: {} }),
      add: (id, amount = 1) =>
        set((s) => ({
          quantities: {
            ...s.quantities,
            [id]: Math.min(99, (s.quantities[id] ?? 0) + Math.max(1, Math.min(99, Math.trunc(amount)))),
          },
        })),
      remove: (id) =>
        set((s) => {
          const quantities = { ...s.quantities };
          delete quantities[id];
          return { quantities };
        }),
      decrease: (id) =>
        set((s) => {
          const quantities = { ...s.quantities };
          if ((quantities[id] ?? 0) <= 1) delete quantities[id];
          else quantities[id]--;
          return { quantities };
        }),
    }),
    {
      name: 'dentora-cart',
      merge: (persisted, current) => {
        const raw = (persisted as { quantities?: Record<string, number> } | null)?.quantities;
        const lines = cartLines(raw ?? {});
        return {
          ...current,
          quantities: Object.fromEntries(lines.map((line) => [line.id, line.quantity])),
        };
      },
    },
  ),
);
