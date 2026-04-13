import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, ProductUI } from "../types";

interface CartState {
  items: CartItem[];
  orderRef: string | null;
  customerEmail: string | null;
  addItem: (product: ProductUI, quantity?: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  setOrderRef: (ref: string, email: string) => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      orderRef: null,
      customerEmail: null,

      addItem: (product, quantity = 1) => {
        set((state) => {
          const existing = state.items.find(
            (item) => item.product.id === product.id,
          );
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id
                  ? {
                      ...item,
                      quantity: Math.min(item.quantity + quantity, 10),
                    }
                  : item,
              ),
            };
          }
          return {
            items: [
              ...state.items,
              { product, quantity: Math.min(quantity, 10) },
            ],
          };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        if (quantity < 1) {
          get().removeItem(productId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId
              ? { ...item, quantity: Math.min(Math.max(1, quantity), 10) }
              : item,
          ),
        }));
      },

      clearCart: () => {
        set({ items: [], orderRef: null, customerEmail: null });
      },

      setOrderRef: (ref, email) => {
        set({ orderRef: ref, customerEmail: email });
      },

      getTotal: () => {
        return get().items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0,
        );
      },

      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: "quickkirana-cart",
    },
  ),
);
