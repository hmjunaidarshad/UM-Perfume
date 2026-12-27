import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

import { Bottle3D } from "@/components/three/Bottle3D";
import { Button } from "@/components/ui/button";
import type { Product } from "@/data/types";
import { formatPrice } from "@/lib/format";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function Hero({ product }: { product: Product }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const items = element.querySelectorAll("[data-hero]");
    if (prefersReducedMotion()) {
      gsap.set(items, { autoAlpha: 1 });
      return;
    }
    const context = gsap.context(() => {
      gsap.fromTo(
        items,
        { autoAlpha: 0, y: 28 },
        { autoAlpha: 1, y: 0, duration: 1.3, ease: "power3.out", stagger: 0.14, delay: 0.25 },
      );
    }, element);
    return () => context.revert();
  }, []);

  return (
    <section ref={root} className="relative flex h-svh min-h-[720px] flex-col overflow-hidden">
      {/* 3D bottle */}
      <div className="absolute inset-x-0 top-16 h-[52%] lg:inset-y-0 lg:top-0 lg:h-full">
        <Bottle3D
          bottle={product.bottle}
          mode="hero"
          fallbackImage={product.image}
          fallbackAlt={`${product.name} perfume bottle`}
        />
      </div>

      {/* Atmosphere, blended over the scene */}
      <div className="glow-gold pointer-events-none absolute left-1/2 top-[34%] size-[95vmin] -translate-x-1/2 -translate-y-1/2 mix-blend-screen lg:top-1/2" />
      <div className="bg-veil pointer-events-none absolute inset-x-0 bottom-0 h-1/2 lg:h-1/4" />

      <div className="relative mx-auto mt-auto grid w-full max-w-7xl gap-8 px-5 pb-12 lg:my-auto lg:grid-cols-[1fr_minmax(300px,30vw)_1fr] lg:items-center lg:px-10 lg:pb-0">
        <div className="text-center lg:text-left">
          <p data-hero className="eyebrow invisible">
            Maison de Haute Parfumerie
          </p>
          <h1 data-hero className="invisible mt-5 text-6xl sm:text-7xl xl:text-8xl 2xl:text-9xl">
            <span className="text-gold-gradient font-semibold">UM</span>{" "}
            <span className="italic lg:block">Perfume</span>
          </h1>
          <p
            data-hero
            className="invisible mx-auto mt-6 max-w-sm text-base leading-relaxed text-muted-foreground lg:mx-0"
          >
            Rare essences, composed with patience and poured by hand. Fragrance made to be
            remembered.
          </p>
          <div
            data-hero
            className="invisible mt-8 flex flex-wrap justify-center gap-3 lg:justify-start"
          >
            <Button asChild variant="gold" size="xl">
              <Link to="/collections">Explore Collection</Link>
            </Button>
            <Button asChild variant="gold-outline" size="xl">
              <Link to="/shop">Shop Now</Link>
            </Button>
          </div>
        </div>

        <div className="hidden lg:block" />

        <div data-hero className="invisible hidden justify-self-end text-right lg:block">
          <p className="eyebrow">The Signature</p>
          <p className="mt-4 font-display text-4xl">{product.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">{product.concentration}</p>
          <p className="mt-1 text-sm text-muted-foreground">{product.tagline}</p>
          <p className="mt-4 font-display text-2xl text-gold">{formatPrice(product.price)}</p>
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="mt-5 inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.3em] text-gold transition-colors hover:text-gold-soft"
          >
            Discover
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex">
        <span className="text-[0.6rem] uppercase tracking-[0.4em] text-muted-foreground">
          Scroll
        </span>
        <span className="h-10 w-px bg-gold/50" />
      </div>
    </section>
  );
}
