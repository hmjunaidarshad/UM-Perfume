import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Product } from "@/data/types";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useShop } from "@/store/shop";

import { Rating } from "./Rating";

export function ProductCard({ product }: { product: Product }) {
  const { add, toggleWish, isWishlisted } = useShop();
  const saved = isWishlisted(product.id);

  return (
    <article className="group relative flex h-full flex-col border border-border bg-surface transition-[border-color,box-shadow,transform] duration-700 hover:-translate-y-1 hover:border-gold/60 hover:shadow-gold">
      <div className="relative overflow-hidden">
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="block aspect-[4/5] overflow-hidden"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={`${product.name} perfume bottle`}
            loading="lazy"
            width={900}
            height={1125}
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
          />
          <div className="bg-veil pointer-events-none absolute inset-x-0 bottom-0 h-1/3 opacity-70" />
        </Link>
        {product.badge && (
          <span className="absolute left-4 top-4 border border-gold/50 bg-background/70 px-3 py-1 text-[0.6rem] uppercase tracking-[0.28em] text-gold backdrop-blur-sm">
            {product.badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleWish(product)}
          aria-pressed={saved}
          aria-label={
            saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
          }
          className="absolute right-4 top-4 flex size-9 cursor-pointer items-center justify-center rounded-full border border-gold/40 bg-background/70 text-gold backdrop-blur-sm transition-colors hover:bg-gold hover:text-primary-foreground"
        >
          <Heart className={cn("size-4", saved && "fill-current")} strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">
          {product.family}
        </p>
        <h3 className="mt-2 text-2xl">
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="transition-colors hover:text-gold"
          >
            {product.name}
          </Link>
        </h3>
        <div className="mt-3 flex items-center justify-between gap-3">
          <Rating value={product.rating} count={product.reviewCount} />
          <p className="font-display text-xl text-gold">{formatPrice(product.price)}</p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button variant="gold" className="h-10 px-2 text-[0.65rem]" onClick={() => add(product)}>
            Add to Cart
          </Button>
          <Button asChild variant="gold-outline" className="h-10 px-2 text-[0.65rem]">
            <Link to="/product/$slug" params={{ slug: product.slug }}>
              View Details
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
