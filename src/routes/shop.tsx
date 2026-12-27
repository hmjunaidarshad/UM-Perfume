import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { z } from "zod";

import { SectionHeading } from "@/components/SectionHeading";
import { RouteError, RouteNotFound } from "@/components/layout/RouteStates";
import { ProductCard } from "@/components/shop/ProductCard";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { collectionsQuery, productsQuery } from "@/lib/api";
import { SORT_OPTIONS, filterProducts, isCategory, isSort } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const searchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  sort: z.string().optional(),
});

export const Route = createFileRoute("/shop")({
  validateSearch: searchSchema,
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(productsQuery),
      context.queryClient.ensureQueryData(collectionsQuery),
    ]);
  },
  head: () => ({
    meta: [
      { title: "Shop All Perfumes | UM Perfume" },
      {
        name: "description",
        content:
          "Browse every UM Perfume fragrance. Search by note and filter by men's, women's, unisex, oud and luxury collections.",
      },
      { property: "og:title", content: "Shop All Perfumes | UM Perfume" },
      {
        property: "og:description",
        content: "Search by note and filter by collection to find your signature scent.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function ShopPage() {
  const { q, category, sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data: products } = useSuspenseQuery(productsQuery);
  const { data: collections } = useSuspenseQuery(collectionsQuery);

  const activeCategory = isCategory(category) ? category : undefined;
  const activeSort = isSort(sort) ? sort : "featured";
  const results = filterProducts(products, { q, category, sort });
  const activeCollection = collections.find((collection) => collection.id === activeCategory);

  const chip = (active: boolean) =>
    cn(
      "cursor-pointer border px-4 py-2 text-[0.65rem] uppercase tracking-[0.25em] transition-colors",
      active
        ? "border-gold bg-gold text-primary-foreground"
        : "border-border text-muted-foreground hover:border-gold/60 hover:text-gold",
    );

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-32 lg:px-10 lg:pt-40">
      <SectionHeading
        as="h1"
        eyebrow="The Boutique"
        title={activeCollection ? activeCollection.name : "All Perfumes"}
        description={
          activeCollection
            ? activeCollection.description
            : "Every fragrance of the house, in one place."
        }
      />

      <div className="mt-12 flex flex-col gap-5 border-y border-border py-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-xs">
          <Search
            className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-gold"
            strokeWidth={1.5}
          />
          <input
            type="search"
            value={q ?? ""}
            onChange={(event) =>
              void navigate({
                to: ".",
                search: (prev) => ({ ...prev, q: event.target.value || undefined }),
                replace: true,
              })
            }
            placeholder="Search name or note"
            aria-label="Search perfumes"
            className="h-10 w-full border-b border-input bg-transparent pl-7 text-sm text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-hidden"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button
            type="button"
            className={chip(!activeCategory)}
            aria-pressed={!activeCategory}
            onClick={() =>
              void navigate({ to: ".", search: (prev) => ({ ...prev, category: undefined }) })
            }
          >
            All
          </button>
          {collections.map((collection) => (
            <button
              key={collection.id}
              type="button"
              className={chip(activeCategory === collection.id)}
              aria-pressed={activeCategory === collection.id}
              onClick={() =>
                void navigate({ to: ".", search: (prev) => ({ ...prev, category: collection.id }) })
              }
            >
              {collection.id}
            </button>
          ))}
        </div>

        <Select
          value={activeSort}
          onValueChange={(value) =>
            void navigate({
              to: ".",
              search: (prev) => ({ ...prev, sort: value === "featured" ? undefined : value }),
            })
          }
        >
          <SelectTrigger
            className="h-10 w-full rounded-none border-border lg:w-52"
            aria-label="Sort perfumes"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-none border-border">
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.id} value={option.id} className="rounded-none">
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <p className="mt-6 text-xs uppercase tracking-[0.25em] text-muted-foreground" role="status">
        {results.length === 1 ? "1 perfume" : `${results.length} perfumes`}
      </p>

      {results.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-16 text-center">
          <p className="font-display text-3xl">No perfumes match your search</p>
          <p className="mt-3 text-sm text-muted-foreground">
            Try a different note, or clear the filters.
          </p>
          <Button
            variant="gold-outline"
            size="xl"
            className="mt-8"
            onClick={() => void navigate({ to: ".", search: {} })}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}
