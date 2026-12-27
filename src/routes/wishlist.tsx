import { Link, createFileRoute } from "@tanstack/react-router";

import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard } from "@/components/shop/ProductCard";
import { Button } from "@/components/ui/button";
import { useShop } from "@/store/shop";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Your Wishlist | UM Perfume" },
      { name: "description", content: "The UM Perfume fragrances you have saved for later." },
      { property: "og:title", content: "Your Wishlist | UM Perfume" },
      {
        property: "og:description",
        content: "The UM Perfume fragrances you have saved for later.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { wishlist, ready } = useShop();

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-32 lg:px-10 lg:pt-40">
      <SectionHeading as="h1" eyebrow="Saved for Later" title="Your Wishlist" />
      {!ready ? (
        <div
          className="mx-auto mt-16 h-40 max-w-md animate-shimmer"
          role="status"
          aria-label="Loading wishlist"
        />
      ) : wishlist.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="font-display text-3xl">Nothing saved yet</p>
          <p className="mt-3 text-sm text-muted-foreground">
            Tap the heart on any perfume to keep it here.
          </p>
          <Button asChild variant="gold" size="xl" className="mt-8">
            <Link to="/shop">Discover Perfumes</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
