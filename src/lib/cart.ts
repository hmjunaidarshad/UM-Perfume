export interface CartItem {
  productId: string;
  quantity: number;
}

export const MAX_QUANTITY = 10;

function clampQuantity(quantity: number): number {
  return Math.max(0, Math.min(MAX_QUANTITY, Math.floor(quantity)));
}

/** Adds to the cart; adding a product already in the cart raises its quantity. */
export function addItem(items: CartItem[], productId: string, quantity = 1): CartItem[] {
  const existing = items.find((item) => item.productId === productId);
  if (!existing) {
    const next = clampQuantity(quantity);
    return next > 0 ? [...items, { productId, quantity: next }] : items;
  }
  return setQuantity(items, productId, existing.quantity + quantity);
}

/** Sets a line's quantity; zero or less removes the line. */
export function setQuantity(items: CartItem[], productId: string, quantity: number): CartItem[] {
  const next = clampQuantity(quantity);
  if (next === 0) return removeItem(items, productId);
  return items.map((item) => (item.productId === productId ? { ...item, quantity: next } : item));
}

export function removeItem(items: CartItem[], productId: string): CartItem[] {
  return items.filter((item) => item.productId !== productId);
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function cartSubtotal(
  items: CartItem[],
  priceOf: (productId: string) => number | undefined,
): number {
  return items.reduce((sum, item) => sum + (priceOf(item.productId) ?? 0) * item.quantity, 0);
}

export function toggleWishlist(ids: string[], productId: string): string[] {
  return ids.includes(productId) ? ids.filter((id) => id !== productId) : [...ids, productId];
}
