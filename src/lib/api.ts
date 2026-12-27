import { queryOptions } from "@tanstack/react-query";

import { sampleCollections, sampleProducts, sampleReviews } from "@/data/products";
import type { Collection, OrderConfirmation, OrderInput, Product, Review } from "@/data/types";

/**
 * Single data-access layer for the store.
 *
 * Today every function answers from the sample data in src/data. When the Laravel
 * API is ready, set VITE_API_URL and each function calls its REST endpoint instead:
 *   GET  /products            GET /products/{slug}
 *   GET  /collections         GET /reviews
 *   POST /orders              POST /newsletter
 * Nothing outside this file needs to change.
 */
const API_URL: string | undefined = import.meta.env["VITE_API_URL"];

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { Accept: "application/json", "Content-Type": "application/json", ...init?.headers },
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  const body: unknown = await response.json();
  // Laravel API resources wrap payloads in { data: ... }.
  if (body && typeof body === "object" && "data" in body) return (body as { data: T }).data;
  return body as T;
}

export async function fetchProducts(): Promise<Product[]> {
  if (API_URL) return request<Product[]>("/products");
  return sampleProducts;
}

export async function fetchProduct(slug: string): Promise<Product | null> {
  if (API_URL) {
    try {
      return await request<Product>(`/products/${encodeURIComponent(slug)}`);
    } catch {
      return null;
    }
  }
  return sampleProducts.find((product) => product.slug === slug) ?? null;
}

export async function fetchCollections(): Promise<Collection[]> {
  if (API_URL) return request<Collection[]>("/collections");
  return sampleCollections;
}

export async function fetchReviews(): Promise<Review[]> {
  if (API_URL) return request<Review[]>("/reviews");
  return sampleReviews;
}

export async function submitOrder(order: OrderInput): Promise<OrderConfirmation> {
  if (API_URL) {
    return request<OrderConfirmation>("/orders", { method: "POST", body: JSON.stringify(order) });
  }
  // Sample mode: nothing is stored or charged.
  await new Promise((resolve) => setTimeout(resolve, 900));
  return { orderNumber: `UM-${Date.now().toString().slice(-8)}` };
}

export async function subscribeNewsletter(email: string): Promise<void> {
  if (API_URL) {
    await request<unknown>("/newsletter", { method: "POST", body: JSON.stringify({ email }) });
    return;
  }
  // Sample mode: the address is not stored anywhere.
  await new Promise((resolve) => setTimeout(resolve, 600));
}

export const productsQuery = queryOptions({
  queryKey: ["products"],
  queryFn: fetchProducts,
  staleTime: 5 * 60_000,
});

export const productQuery = (slug: string) =>
  queryOptions({
    queryKey: ["products", slug],
    queryFn: () => fetchProduct(slug),
    staleTime: 5 * 60_000,
  });

export const collectionsQuery = queryOptions({
  queryKey: ["collections"],
  queryFn: fetchCollections,
  staleTime: 5 * 60_000,
});

export const reviewsQuery = queryOptions({
  queryKey: ["reviews"],
  queryFn: fetchReviews,
  staleTime: 5 * 60_000,
});
