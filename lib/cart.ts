// Pure cart logic (no React, no imports) — used by the cart provider and unit tests.

export interface CartItem {
  productId: number;
  size: string;
  quantity: number;
}

export type CartAction =
  | { type: "add"; productId: number; size: string; quantity?: number }
  | { type: "setQuantity"; productId: number; size: string; quantity: number }
  | { type: "remove"; productId: number; size: string }
  | { type: "clear" }
  | { type: "hydrate"; items: CartItem[] };

export const MAX_QUANTITY = 10;
export const FREE_SHIPPING_THRESHOLD = 200;
export const SHIPPING_FEE = 25;
export const PROMO_CODES: Record<string, number> = { WELCOME10: 0.1 };

const clampQty = (q: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.floor(q)));
const same = (a: CartItem, productId: number, size: string) =>
  a.productId === productId && a.size === size;

export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "add": {
      const qty = action.quantity ?? 1;
      const existing = state.find((i) => same(i, action.productId, action.size));
      if (existing) {
        return state.map((i) =>
          same(i, action.productId, action.size) ? { ...i, quantity: clampQty(i.quantity + qty) } : i,
        );
      }
      return [...state, { productId: action.productId, size: action.size, quantity: clampQty(qty) }];
    }
    case "setQuantity":
      if (action.quantity < 1) return state.filter((i) => !same(i, action.productId, action.size));
      return state.map((i) =>
        same(i, action.productId, action.size) ? { ...i, quantity: clampQty(action.quantity) } : i,
      );
    case "remove":
      return state.filter((i) => !same(i, action.productId, action.size));
    case "clear":
      return [];
    case "hydrate":
      return Array.isArray(action.items)
        ? action.items.filter(
            (i) => i && typeof i.productId === "number" && typeof i.size === "string" && i.quantity > 0,
          )
        : [];
  }
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((n, i) => n + i.quantity, 0);
}

export function normalizePromo(code: string): string {
  return code.trim().toUpperCase();
}

export function computeTotals(
  items: CartItem[],
  priceOf: (productId: number) => number | undefined,
  promoCode?: string,
) {
  const subtotal = items.reduce((sum, i) => sum + (priceOf(i.productId) ?? 0) * i.quantity, 0);
  const rate = promoCode ? PROMO_CODES[normalizePromo(promoCode)] ?? 0 : 0;
  const discount = Math.round(subtotal * rate);
  const afterDiscount = subtotal - discount;
  const shipping = items.length === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  return {
    subtotal,
    discount,
    shipping,
    total: afterDiscount + shipping,
    remainingForFreeShipping: Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount),
  };
}
