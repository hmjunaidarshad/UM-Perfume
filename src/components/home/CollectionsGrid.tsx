import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import type { Collection } from "@/data/types";
import { cn } from "@/lib/utils";

export function CollectionsGrid({ collections }: { collections: Collection[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
      {collections.map((collection, index) => (
        <Link
          key={collection.id}
          to="/shop"
          search={{ category: collection.id }}
          className={cn(
            "group relative block aspect-[3/4] overflow-hidden border border-border transition-[border-color,box-shadow] duration-700 hover:border-gold/60 hover:shadow-gold sm:aspect-[4/5]",
            index < 2 ? "lg:col-span-3 lg:aspect-[16/11]" : "lg:col-span-2",
            index === 4 && "sm:col-span-2 sm:aspect-[16/9] lg:col-span-2 lg:aspect-[4/5]",
          )}
        >
          <img
            src={collection.image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
          />
          <div className="bg-veil absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7">
            <div>
              <p className="eyebrow">0{index + 1}</p>
              <h3 className="mt-3 text-3xl sm:text-4xl">{collection.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{collection.description}</p>
            </div>
            <span className="flex size-11 shrink-0 items-center justify-center border border-gold/50 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-primary-foreground">
              <ArrowUpRight className="size-4" strokeWidth={1.5} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
