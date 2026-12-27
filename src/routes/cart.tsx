import { Link, createFileRoute } from "@tanstack/react-router";
import { X } from "lucide-react";

import { SectionHeading } from "@/components/SectionHeading";
import { OrderSummary } from "@/components/shop/OrderSummary";
import { QuantitySelector } from "@/components/shop/QuantitySelector";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { useShop } from "@/store/shop";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Shopping Bag | UM Perfume" },
      { name: "description", content: "Review the perfumes in your UM Perfume shopping bag." },
      { property: "og:title", content: "Shopping Bag | UM Perfume" },
      {
        property: "og:description",
        content: "Review the perfumes in your UM Perfume shopping bag.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { lines, subtotal, ready, updateQuantity, remove } = useShop();

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-32 lg:px-10 lg:pt-40">
      <SectionHeading as="h1" eyebrow="Your Selection" title="Shopping Bag" />
      {!ready ? (
        <div
          className="mx-auto mt-16 h-40 max-w-md animate-shimmer"
          role="status"
          aria-label="Loading bag"
        />
      ) : lines.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="font-display text-3xl">Your bag is empty</p>
          <p className="mt-3 text-sm text-muted-foreground">
            Discover a fragrance worth remembering.
          </p>
          <Button asChild variant="gold" size="xl" className="mt-8">
            <Link to="/shop">Shop Now</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_380px]">
          <ul className="divide-y divide-border border-y border-border">
            {lines.map(({ product, quantity, lineTotal }) => (
              <li key={product.id} className="flex gap-5 py-6">
                <Link to="/product/$slug" params={{ slug: product.slug }} className="shrink-0">
                  <img
                    src={product.image}
                    alt={`${product.name} perfume bottle`}
                    className="h-32 w-24 object-cover sm:h-40 sm:w-32"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground">
                        {product.family}
                      </p>
                      <h2 className="mt-1 text-2xl sm:text-3xl">
                        <Link
                          to="/product/$slug"
                          params={{ slug: product.slug }}
                          className="hover:text-gold"
                        >
                          {product.name}
                        </Link>
                      </h2>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {product.concentration} · {product.size} · {formatPrice(product.price)} each
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="shrink-0 cursor-pointer p-1 text-muted-foreground transition-colors hover:text-gold"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <QuantitySelector
                      size="sm"
                      value={quantity}
                      onChange={(value) => updateQuantity(product.id, value)}
                      label={`Quantity of ${product.name}`}
                    />
                    <p className="font-display text-2xl text-gold">{formatPrice(lineTotal)}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <OrderSummary lines={lines} total={subtotal} showItems={false}>
              <div className="mt-7 grid gap-3">
                <Button asChild variant="gold" size="xl">
                  <Link to="/checkout">Proceed to Checkout</Link>
                </Button>
                <Button asChild variant="gold-outline" size="xl">
                  <Link to="/shop">Continue Shopping</Link>
                </Button>
              </div>
            </OrderSummary>
          </div>
        </div>
      )}
    </div>
  );
}
