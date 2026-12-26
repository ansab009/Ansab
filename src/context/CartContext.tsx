import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, OrderSnapshot, OrderTotals, Product } from '../types';
import { calculateOrderTotals } from '../utils/calculations';

const CART_STORAGE_KEY = 'il_forno_cart_v1';
const LAST_ORDER_STORAGE_KEY = 'il_forno_last_order_v1';

interface CartContextValue {
  items: CartItem[];
  totals: OrderTotals;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  lastOrder: OrderSnapshot | null;
  saveLastOrder: (order: OrderSnapshot) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        entry &&
        typeof entry === 'object' &&
        entry.product &&
        typeof entry.product.id === 'string' &&
        typeof entry.product.price === 'number' &&
        typeof entry.quantity === 'number' &&
        entry.quantity > 0
    );
  } catch {
    return [];
  }
}

function loadStoredOrder(): OrderSnapshot | null {
  try {
    const raw = window.localStorage.getItem(LAST_ORDER_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as OrderSnapshot;
  } catch {
    return null;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => loadStoredCart());
  const [lastOrder, setLastOrder] = useState<OrderSnapshot | null>(() =>
    loadStoredOrder()
  );
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [items]);

  useEffect(() => {
    try {
      if (lastOrder) {
        window.localStorage.setItem(
          LAST_ORDER_STORAGE_KEY,
          JSON.stringify(lastOrder)
        );
      }
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [lastOrder]);

  const totals = useMemo(() => calculateOrderTotals(items), [items]);

  const addToCart = (product: Product, quantity = 1) => {
    const safeQty = Math.max(1, Math.floor(quantity));
    setItems((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + safeQty }
            : entry
        );
      }
      return [...prev, { product, quantity: safeQty }];
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((entry) => entry.product.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.product.id === productId
          ? { ...entry, quantity: Math.floor(quantity) }
          : entry
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((entry) => entry.product.id !== productId));
  };

  const clearCart = () => setItems([]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totals,
      isCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      toggleCart: () => setIsCartOpen((prev) => !prev),
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      lastOrder,
      saveLastOrder: setLastOrder,
    }),
    [items, totals, isCartOpen, lastOrder]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
