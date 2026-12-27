import { describe, expect, it } from "vitest";

import {
  MAX_QUANTITY,
  addItem,
  cartCount,
  cartSubtotal,
  setQuantity,
  toggleWishlist,
} from "@/lib/cart";

const prices: Record<string, number> = { a: 165, b: 285 };
const priceOf = (id: string) => prices[id];

describe("cart", () => {
  it("adding the same product again raises its quantity instead of adding a line", () => {
    const items = addItem(addItem([], "a"), "a", 2);
    expect(items).toEqual([{ productId: "a", quantity: 3 }]);
  });

  it("setting a quantity to zero removes the line", () => {
    const items = setQuantity(addItem(addItem([], "a"), "b"), "a", 0);
    expect(items).toEqual([{ productId: "b", quantity: 1 }]);
  });

  it("caps a line at the maximum quantity", () => {
    expect(addItem([], "a", 99)).toEqual([{ productId: "a", quantity: MAX_QUANTITY }]);
  });

  it("totals price times quantity across lines", () => {
    const items = addItem(addItem([], "a", 2), "b", 1);
    expect(cartCount(items)).toBe(3);
    expect(cartSubtotal(items, priceOf)).toBe(615);
  });
});

describe("wishlist", () => {
  it("toggles a product in and out", () => {
    expect(toggleWishlist([], "a")).toEqual(["a"]);
    expect(toggleWishlist(["a", "b"], "a")).toEqual(["b"]);
  });
});
