import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";

import { QuantitySelector } from "@/components/shop/QuantitySelector";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { formatPrice } from "@/lib/format";
import { useShop } from "@/store/shop";

export function CartDrawer() {
  const { lines, subtotal, count, updateQuantity, remove, cartOpen, setCartOpen } = useShop();
  const close = () => setCartOpen(false);

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent className="flex w-full flex-col gap-0 border-border bg-background p-0 sm:max-w-md">
        <div className="border-b border-border px-6 py-6">
          <SheetTitle className="font-display text-3xl font-medium">Your Bag</SheetTitle>
          <SheetDescription className="mt-1 text-xs uppercase tracking-[0.25em] text-muted-foreground">
            {count === 1 ? "1 item" : `${count} items`}
          </SheetDescription>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
            <p className="font-display text-2xl">Your bag is empty</p>
            <p className="text-sm text-muted-foreground">Discover a fragrance worth remembering.</p>
            <Button asChild variant="gold" size="xl" onClick={close}>
              <Link to="/shop">Shop Now</Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {lines.map(({ product, quantity, lineTotal }) => (
                <li key={product.id} className="flex gap-4 py-5">
                  <Link
                    to="/product/$slug"
                    params={{ slug: product.slug }}
                    onClick={close}
                    className="shrink-0"
                  >
                    <img
                      src={product.image}
                      alt=""
                      className="h-24 w-20 object-cover"
                      loading="lazy"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-display text-xl">{product.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {product.concentration} · {product.size}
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
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <QuantitySelector
                        size="sm"
                        value={quantity}
                        onChange={(value) => updateQuantity(product.id, value)}
                        label={`Quantity of ${product.name}`}
                      />
                      <p className="text-gold">{formatPrice(lineTotal)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-border px-6 py-6">
              <div className="flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  Subtotal
                </span>
                <span className="font-display text-3xl text-gold">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Complimentary shipping on every order.
              </p>
              <div className="mt-5 grid gap-3">
                <Button asChild variant="gold" size="xl" onClick={close}>
                  <Link to="/checkout">Checkout</Link>
                </Button>
                <Button asChild variant="gold-outline" size="xl" onClick={close}>
                  <Link to="/cart">View Bag</Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
