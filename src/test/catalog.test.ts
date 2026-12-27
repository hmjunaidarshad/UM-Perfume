import { describe, expect, it } from "vitest";

import { sampleProducts } from "@/data/products";
import { filterProducts } from "@/lib/catalog";

describe("product search and filters", () => {
  it("filters by category", () => {
    const result = filterProducts(sampleProducts, { category: "men" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((product) => product.category === "men")).toBe(true);
  });

  it("searches names and fragrance notes, ignoring case", () => {
    expect(filterProducts(sampleProducts, { q: "ROSE imp" }).map((p) => p.slug)).toEqual([
      "rose-imperiale",
    ]);
    expect(filterProducts(sampleProducts, { q: "saffron" }).map((p) => p.slug)).toEqual([
      "oud-royal",
      "or-sultan",
    ]);
  });

  it("sorts by price, lowest first", () => {
    const prices = filterProducts(sampleProducts, { sort: "price-asc" }).map((p) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
});
