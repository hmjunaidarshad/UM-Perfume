import { Minus, Plus } from "lucide-react";

import { MAX_QUANTITY } from "@/lib/cart";
import { cn } from "@/lib/utils";

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  label: string;
  size?: "sm" | "md";
}

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  label,
  size = "md",
}: QuantitySelectorProps) {
  const button = cn(
    "flex cursor-pointer items-center justify-center text-foreground transition-colors hover:text-gold disabled:cursor-not-allowed disabled:opacity-30",
    size === "sm" ? "size-8" : "size-11",
  );
  return (
    <div className="inline-flex items-center border border-border" role="group" aria-label={label}>
      <button
        type="button"
        className={button}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus className="size-3.5" />
      </button>
      <span
        className={cn("text-center text-sm tabular-nums", size === "sm" ? "w-7" : "w-10")}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        className={button}
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QUANTITY}
        aria-label="Increase quantity"
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}
