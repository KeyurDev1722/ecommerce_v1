import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Product } from '@shared/types/product.types';

interface CartItem {
  product: Product;
  variantId?: number;
  qty: number;
}

interface CartContextValue {
  items: CartItem[];
  addItem: (product: Product, qty?: number, variantId?: number) => void;
  removeItem: (productId: number, variantId?: number) => void;
  updateQty: (productId: number, qty: number, variantId?: number) => void;
  clearCart: () => void;
  total: number;
  count: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (product: Product, qty = 1, variantId?: number) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.variantId === variantId);
      if (existing) return prev.map((i) => i === existing ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { product, variantId, qty }];
    });
  };

  const removeItem = (productId: number, variantId?: number) => {
    setItems((prev) => prev.filter((i) => !(i.product.id === productId && i.variantId === variantId)));
  };

  const updateQty = (productId: number, qty: number, variantId?: number) => {
    if (qty <= 0) return removeItem(productId, variantId);
    setItems((prev) => prev.map((i) => i.product.id === productId && i.variantId === variantId ? { ...i, qty } : i));
  };

  const clearCart = () => setItems([]);

  const total = items.reduce((sum, i) => sum + Number(i.product.salePrice || i.product.price) * i.qty, 0);
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
