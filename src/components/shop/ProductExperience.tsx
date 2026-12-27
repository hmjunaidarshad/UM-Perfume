import { Heart, Move3d } from "lucide-react";
import { useEffect, useState } from "react";

import { Bottle3D } from "@/components/three/Bottle3D";
import { Button } from "@/components/ui/button";
import type { Product } from "@/data/types";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useShop } from "@/store/shop";

import { QuantitySelector } from "./QuantitySelector";
import { Rating } from "./Rating";

interface ProductExperienceProps {
  product: Product;
  /** Heading level for the product name: h1 on its own page, h3 inside a section. */
  heading?: "h1" | "h3";
}

const NOTE_GROUPS = [
  { key: "top", label: "Top Notes", hint: "First impression" },
  { key: "heart", label: "Heart Notes", hint: "The character" },
  { key: "base", label: "Base Notes", hint: "The lasting trail" },
] as const;

export function ProductExperience({ product, heading: Heading = "h3" }: ProductExperienceProps) {
  const { add, toggleWish, isWishlisted } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [view, setView] = useState<"3d" | "photo">("3d");
  const saved = isWishlisted(product.id);

  useEffect(() => {
    setQuantity(1);
  }, [product.id]);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="relative">
        <div className="relative aspect-[4/5] overflow-hidden border border-border bg-background sm:aspect-square lg:aspect-[4/5]">
          {view === "3d" ? (
            <Bottle3D
              key={product.id}
              bottle={product.bottle}
              mode="inspect"
              fallbackImage={product.image}
              fallbackAlt={`${product.name} perfume bottle`}
            />
          ) : (
            <img
              src={product.image}
              alt={`${product.name} perfume bottle`}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          {view === "3d" && (
            <div className="glow-gold pointer-events-none absolute left-1/2 top-1/2 size-[90%] -translate-x-1/2 -translate-y-1/2 mix-blend-screen" />
          )}
          {view === "3d" && (
            <p className="pointer-events-none absolute inset-x-0 bottom-5 flex items-center justify-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">
              <Move3d className="size-4 text-gold" strokeWidth={1.5} />
              Drag to rotate
            </p>
          )}
        </div>
        <div className="mt-4 flex justify-center gap-2" role="group" aria-label="Product view">
          {(["3d", "photo"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setView(option)}
              aria-pressed={view === option}
              className={cn(
                "cursor-pointer border px-5 py-2 text-[0.65rem] uppercase tracking-[0.28em] transition-colors",
                view === option
                  ? "border-gold bg-gold text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-gold/60 hover:text-gold",
              )}
            >
              {option === "3d" ? "3D View" : "Photo"}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow">
          {product.family} · {product.concentration}
        </p>
        <Heading className="mt-4 text-5xl sm:text-6xl">{product.name}</Heading>
        <Rating value={product.rating} count={product.reviewCount} className="mt-5" />
        <p className="mt-6 leading-relaxed text-muted-foreground">{product.description}</p>

        <dl className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-3">
          {NOTE_GROUPS.map((group) => (
            <div key={group.key} className="bg-background p-5">
              <dt>
                <span className="block font-display text-xl text-gold">{group.label}</span>
                <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.25em] text-muted-foreground">
                  {group.hint}
                </span>
              </dt>
              <dd className="mt-4 space-y-1 text-sm text-foreground">
                {product.notes[group.key].map((note) => (
                  <span key={note} className="block">
                    {note}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex items-baseline gap-3">
          <p className="font-display text-4xl text-gold">{formatPrice(product.price)}</p>
          <p className="text-sm text-muted-foreground">{product.size}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <QuantitySelector
            value={quantity}
            onChange={setQuantity}
            label={`Quantity of ${product.name}`}
          />
          <Button
            variant="gold"
            size="xl"
            className="min-w-44 flex-1 sm:flex-none"
            onClick={() => add(product, quantity)}
          >
            Add to Cart
          </Button>
          <button
            type="button"
            onClick={() => toggleWish(product)}
            aria-pressed={saved}
            aria-label={
              saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
            }
            className="flex size-12 cursor-pointer items-center justify-center border border-gold/50 text-gold transition-colors hover:bg-gold hover:text-primary-foreground"
          >
            <Heart className={cn("size-4", saved && "fill-current")} strokeWidth={1.5} />
          </button>
        </div>
        <p className="mt-5 text-xs text-muted-foreground">
          Complimentary shipping and gift wrapping on every order.
        </p>
      </div>
    </div>
  );
}
