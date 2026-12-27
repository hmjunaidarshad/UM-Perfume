import { useQuery } from "@tanstack/react-query";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { toast } from "sonner";

import type { Product } from "@/data/types";
import { productsQuery } from "@/lib/api";
import {
  addItem,
  cartCount,
  cartSubtotal,
  removeItem,
  setQuantity,
  toggleWishlist,
  type CartItem,
} from "@/lib/cart";

const CART_KEY = "um-perfume:cart";
const WISHLIST_KEY = "um-perfume:wishlist";

export interface CartLine {
  product: Product;
  quantity: number;
  lineTotal: number;
}

interface ShopContextValue {
  ready: boolean;
  lines: CartLine[];
  count: number;
  subtotal: number;
  wishlist: Product[];
  isWishlisted: (productId: string) => boolean;
  add: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  toggleWish: (product: Product) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const { data: products = [] } = useQuery(productsQuery);
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishIds, setWishIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  // Stored cart is read after mount so server and first client render match.
  useEffect(() => {
    setItems(readStored<CartItem[]>(CART_KEY, []));
    setWishIds(readStored<string[]>(WISHLIST_KEY, []));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(CART_KEY, JSON.stringify(items));
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishIds));
  }, [items, wishIds, ready]);

  const add = useCallback((product: Product, quantity = 1) => {
    setItems((current) => addItem(current, product.id, quantity));
    toast(`${product.name} added to your bag`, {
      action: { label: "View bag", onClick: () => setCartOpen(true) },
    });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setItems((current) => setQuantity(current, productId, quantity));
  }, []);

  const remove = useCallback((productId: string) => {
    setItems((current) => removeItem(current, productId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const toggleWish = useCallback(
    (product: Product) => {
      const wasSaved = wishIds.includes(product.id);
      setWishIds((current) => toggleWishlist(current, product.id));
      toast(
        wasSaved ? `${product.name} removed from wishlist` : `${product.name} saved to wishlist`,
      );
    },
    [wishIds],
  );

  const value = useMemo<ShopContextValue>(() => {
    const byId = new Map(products.map((product) => [product.id, product]));
    const lines: CartLine[] = [];
    for (const item of items) {
      const product = byId.get(item.productId);
      if (product) {
        lines.push({ product, quantity: item.quantity, lineTotal: product.price * item.quantity });
      }
    }
    const wishlist = wishIds.flatMap((id) => {
      const product = byId.get(id);
      return product ? [product] : [];
    });
    return {
      ready,
      lines,
      count: cartCount(items),
      subtotal: cartSubtotal(items, (id) => byId.get(id)?.price),
      wishlist,
      isWishlisted: (productId) => wishIds.includes(productId),
      add,
      updateQuantity,
      remove,
      clear,
      toggleWish,
      cartOpen,
      setCartOpen,
    };
  }, [products, items, wishIds, ready, add, updateQuantity, remove, clear, toggleWish, cartOpen]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopContextValue {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used inside ShopProvider");
  return context;
}
