import type { CategoryId, Product } from "@/data/types";

export const CATEGORY_IDS: CategoryId[] = ["men", "women", "unisex", "oud", "luxury"];

export type SortId = "featured" | "price-asc" | "price-desc" | "rating";

export const SORT_OPTIONS: { id: SortId; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "rating", label: "Top Rated" },
];

export function isCategory(value: string | undefined): value is CategoryId {
  return CATEGORY_IDS.includes(value as CategoryId);
}

export function isSort(value: string | undefined): value is SortId {
  return SORT_OPTIONS.some((option) => option.id === value);
}

interface Filters {
  q?: string | undefined;
  category?: string | undefined;
  sort?: string | undefined;
}

/** Search matches name, fragrance type and any note; category and sort narrow and order the result. */
export function filterProducts(products: Product[], { q, category, sort }: Filters): Product[] {
  const term = q?.trim().toLowerCase() ?? "";
  const result = products.filter((product) => {
    if (isCategory(category) && product.category !== category) return false;
    if (!term) return true;
    const haystack = [
      product.name,
      product.family,
      product.category,
      ...product.notes.top,
      ...product.notes.heart,
      ...product.notes.base,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(term);
  });

  switch (sort) {
    case "price-asc":
      return [...result].sort((a, b) => a.price - b.price);
    case "price-desc":
      return [...result].sort((a, b) => b.price - a.price);
    case "rating":
      return [...result].sort((a, b) => b.rating - a.rating);
    default:
      return result;
  }
}
