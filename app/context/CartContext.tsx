'use client';

import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type Product from '../types/product';
import type { CartItem } from '../types/product';

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  clearItems: () => void;
  getItemQuantity: (productId: number) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (product: Product) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);
      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }

      return [...currentItems, { ...product, qty: 1 }];
    });
  };

  const removeItem = (productId: number) => {
    setItems((currentItems) =>
      currentItems.flatMap((item) => {
        if (item.id !== productId) {
          return [item];
        }
        return item.qty > 1 ? [{ ...item, qty: item.qty - 1 }] : [];
      }),
    );
  };

  const clearItems = () => setItems([]);

  const getItemQuantity = (productId: number) =>
    items.find((item) => item.id === productId)?.qty ?? 0;
  const itemCount = items.reduce((total, item) => total + item.qty, 0);

  return (
    <CartContext.Provider
      value={{ items, itemCount, addItem, removeItem, clearItems, getItemQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }

  return context;
}