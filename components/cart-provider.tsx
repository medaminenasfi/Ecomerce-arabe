"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { cartCount, cartReducer, type CartAction, type CartItem } from "@/lib/cart";

const STORAGE_KEY = "matjari-cart-v1";

interface CartContextValue {
  items: CartItem[];
  count: number;
  hydrated: boolean;
  dispatch: (action: CartAction) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, rawDispatch] = useReducer(cartReducer, []);
  const [hydrated, setHydrated] = useState(false);
  const skipFirstSave = useRef(true);

  // Load the saved cart once on the client.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) rawDispatch({ type: "hydrate", items: JSON.parse(saved) });
    } catch {
      /* corrupted storage — start empty */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (skipFirstSave.current) {
      skipFirstSave.current = false;
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage full or disabled */
    }
  }, [items, hydrated]);

  const dispatch = useCallback((action: CartAction) => rawDispatch(action), []);
  const value = useMemo(
    () => ({ items, count: cartCount(items), hydrated, dispatch }),
    [items, hydrated, dispatch],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
