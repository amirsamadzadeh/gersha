import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface CartItem {
  variantId: string;
  quantity: number;
  image: string;
  price: string;
  stock: number;
}

interface CartStore {
  items: CartItem[];
  hasHydrated: boolean;

  addItem: (
    variantId: string,
    quantity: number,
    stock: number,
    image: string,
    price: string,
  ) => boolean;
  removeItem: (variantId: string) => void;
  increaseQuantity: (variantId: string, stock: number) => boolean;
  decreaseQuantity: (variantId: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      hasHydrated: false,

      addItem: (variantId, quantity, stock, image, price) => {
        if (!Number.isInteger(quantity) || quantity <= 0 || stock <= 0)
          return false;

        let added = false;

        set((state) => {
          const existing = state.items.find(
            (item) => item.variantId === variantId,
          );

          if (existing) {
            if (existing.quantity >= stock) return state;

            added = true;

            return {
              items: state.items.map((item) =>
                item.variantId === variantId
                  ? {
                      ...item,
                      quantity: Math.min(item.quantity + quantity, stock),
                    }
                  : item,
              ),
            };
          }

          added = true;

          return {
            items: [
              ...state.items,
              {
                variantId,
                quantity: Math.min(quantity, stock),
                image,
                price,
                stock,
              },
            ],
          };
        });

        return added;
      },

      removeItem: (variantId) => {
        set((state) => ({
          items: state.items.filter((item) => item.variantId !== variantId),
        }));
      },

      increaseQuantity: (variantId, stock) => {
        let increased = false;

        set((state) => ({
          items: state.items.map((item) => {
            if (item.variantId !== variantId || item.quantity >= stock)
              return item;

            increased = true;

            return { ...item, quantity: item.quantity + 1 };
          }),
        }));

        return increased;
      },

      decreaseQuantity: (variantId) => {
        set((state) => ({
          items: state.items
            .map((item) =>
              item.variantId === variantId
                ? { ...item, quantity: item.quantity - 1 }
                : item,
            )
            .filter((item) => item.quantity > 0),
        }));
      },

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "store-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
      }),
      onRehydrateStorage: () => () => {
        useCartStore.setState({ hasHydrated: true });
      },
    },
  ),
);
