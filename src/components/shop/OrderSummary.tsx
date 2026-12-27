import type { ReactNode } from "react";

import { formatPrice } from "@/lib/format";
import type { CartLine } from "@/store/shop";

interface OrderSummaryProps {
  lines: CartLine[];
  total: number;
  showItems?: boolean;
  children?: ReactNode;
}

export function OrderSummary({ lines, total, showItems = true, children }: OrderSummaryProps) {
  return (
    <aside className="border border-border bg-surface p-7" aria-label="Order summary">
      <h2 className="text-3xl">Order Summary</h2>
      {showItems && (
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {lines.map(({ product, quantity, lineTotal }) => (
            <li key={product.id} className="flex items-center gap-4 py-4">
              <img
                src={product.image}
                alt=""
                className="h-16 w-14 shrink-0 object-cover"
                loading="lazy"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-lg">{product.name}</p>
                <p className="text-xs text-muted-foreground">Qty {quantity}</p>
              </div>
              <p className="text-sm">{formatPrice(lineTotal)}</p>
            </li>
          ))}
        </ul>
      )}
      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Shipping</dt>
          <dd className="text-gold">Complimentary</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-border pt-4">
          <dt className="text-xs uppercase tracking-[0.25em]">Total</dt>
          <dd className="font-display text-3xl text-gold">{formatPrice(total)}</dd>
        </div>
      </dl>
      {children}
    </aside>
  );
}
