import { Link } from "@tanstack/react-router";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard } from "@/components/shop/ProductCard";
import { Button } from "@/components/ui/button";
import type { Product } from "@/data/types";

export function FeaturedCollection({ products }: { products: Product[] }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-10 lg:py-32">
      <Reveal>
        <SectionHeading
          eyebrow="Featured Collection"
          title="The House Signatures"
          description="Four compositions that define UM Perfume, each built around a single extraordinary ingredient."
        />
      </Reveal>
      <Reveal stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Reveal>
      <div className="mt-12 text-center">
        <Button asChild variant="gold-outline" size="xl">
          <Link to="/shop">View All Perfumes</Link>
        </Button>
      </div>
    </section>
  );
}
