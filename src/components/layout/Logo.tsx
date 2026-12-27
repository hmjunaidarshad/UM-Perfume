import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn("inline-flex flex-col items-center leading-none", className)}
      aria-label="UM Perfume home"
    >
      <span className="text-gold-gradient font-display text-3xl font-semibold tracking-[0.18em]">
        UM
      </span>
      <span className="mt-1 text-[0.5rem] uppercase tracking-[0.55em] text-foreground/80">
        Perfume
      </span>
    </Link>
  );
}
