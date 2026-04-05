import { create } from 'zustand';
import type { Product } from '../../shared/types/product.types';

interface CartItem {
  product: Product;
  variantId?: number;
  qty: number;
}

interface CartState {
  items: CartItem[];
  addItem: (product: Product, qty?: number, variantId?: number) => void;
  removeItem: (productId: number, variantId?: number) => void;
  updateQty: (productId: number, qty: number, variantId?: number) => void;
  clearCart: () => void;
  total: () => number;
  count: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addItem: (product, qty = 1, variantId) =>
    set((state) => {
      const existing = state.items.find(
        (i) => i.product.id === product.id && i.variantId === variantId
      );
      if (existing) {
        return {
          items: state.items.map((i) =>
            i === existing ? { ...i, qty: i.qty + qty } : i
          ),
        };
      }
      return { items: [...state.items, { product, variantId, qty }] };
    }),

  removeItem: (productId, variantId) =>
    set((state) => ({
      items: state.items.filter(
        (i) => !(i.product.id === productId && i.variantId === variantId)
      ),
    })),

  updateQty: (productId, qty, variantId) => {
    if (qty <= 0) return get().removeItem(productId, variantId);
    set((state) => ({
      items: state.items.map((i) =>
        i.product.id === productId && i.variantId === variantId ? { ...i, qty } : i
      ),
    }));
  },

  clearCart: () => set({ items: [] }),

  total: () =>
    get().items.reduce(
      (sum, i) => sum + Number(i.product.salePrice || i.product.price) * i.qty,
      0
    ),

  count: () => get().items.reduce((sum, i) => sum + i.qty, 0),
}));
