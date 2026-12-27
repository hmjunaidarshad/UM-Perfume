import { useState } from "react";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductExperience } from "@/components/shop/ProductExperience";
import type { Product } from "@/data/types";
import { cn } from "@/lib/utils";

export function ExperienceSection({ products }: { products: Product[] }) {
  const [selectedId, setSelectedId] = useState(products[0]?.id);
  const selected = products.find((product) => product.id === selectedId) ?? products[0];
  if (!selected) return null;

  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="The 3D Experience"
            title="Turn It in Your Hands"
            description="Rotate the bottle, read the composition and choose your scent."
          />
          <div
            className="mt-10 flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Choose a perfume"
          >
            {products.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => setSelectedId(product.id)}
                aria-pressed={product.id === selected.id}
                className={cn(
                  "cursor-pointer border px-5 py-2.5 font-display text-lg transition-colors",
                  product.id === selected.id
                    ? "border-gold text-gold"
                    : "border-border text-muted-foreground hover:border-gold/50 hover:text-foreground",
                )}
              >
                {product.name}
              </button>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-14">
          <ProductExperience product={selected} />
        </Reveal>
      </div>
    </section>
  );
}
