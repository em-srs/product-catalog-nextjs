'use client';

import { createContext, useContext, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';
import type Product from '../types/product';
import type { CartItem } from '../types/product';

const CART_STORAGE_KEY = 'product-site-cart';
const EMPTY_CART: CartItem[] = [];
const cartListeners = new Set<() => void>();
let cartSnapshot: CartItem[] | undefined;

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  clearItems: () => void;
  getItemQuantity: (productId: number) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return (
    'id' in value &&
    typeof value.id === 'number' &&
    Number.isFinite(value.id) &&
    'title' in value &&
    typeof value.title === 'string' &&
    'description' in value &&
    typeof value.description === 'string' &&
    'category' in value &&
    typeof value.category === 'string' &&
    'price' in value &&
    typeof value.price === 'number' &&
    Number.isFinite(value.price) &&
    'thumbnail' in value &&
    typeof value.thumbnail === 'string' &&
    'qty' in value &&
    typeof value.qty === 'number' &&
    Number.isInteger(value.qty) &&
    value.qty > 0
  );
}

function readCartFromStorage(): CartItem[] {
  try {
    const storedItems = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!storedItems) {
      return [];
    }

    const parsedItems: unknown = JSON.parse(storedItems);
    if (!Array.isArray(parsedItems) || !parsedItems.every(isCartItem)) {
      throw new Error('Stored cart has an invalid format');
    }
    return parsedItems;
  } catch (error) {
    console.error('Unable to load cart from localStorage:', error);
    return [];
  }
}

function getCartSnapshot(): CartItem[] {
  if (typeof window === 'undefined') {
    return EMPTY_CART;
  }
  cartSnapshot ??= readCartFromStorage();
  return cartSnapshot;
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function notifyCartListeners() {
  cartListeners.forEach((listener) => listener());
}

function handleStorageChange(event: StorageEvent) {
  if (event.key !== CART_STORAGE_KEY && event.key !== null) {
    return;
  }
  cartSnapshot = readCartFromStorage();
  notifyCartListeners();
}

function subscribeToCart(listener: () => void) {
  cartListeners.add(listener);
  window.addEventListener('storage', handleStorageChange);
  return () => {
    cartListeners.delete(listener);
    window.removeEventListener('storage', handleStorageChange);
  };
}

function updateCart(update: (currentItems: CartItem[]) => CartItem[]) {
  const updatedItems = update(getCartSnapshot());
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updatedItems));
  } catch (error) {
    console.error('Unable to save cart to localStorage:', error);
  }
  cartSnapshot = updatedItems;
  notifyCartListeners();
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot,
  );

  const addItem = (product: Product) => {
    updateCart((currentItems) => {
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
    updateCart((currentItems) =>
      currentItems.flatMap((item) => {
        if (item.id !== productId) {
          return [item];
        }
        return item.qty > 1 ? [{ ...item, qty: item.qty - 1 }] : [];
      }),
    );
  };

  const clearItems = () => updateCart(() => []);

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