import { Link } from "@tanstack/react-router";

import atelier from "@/assets/atelier.jpg";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";

export function BrandStory({ showLink = true }: { showLink?: boolean }) {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-32">
      <Reveal className="relative">
        <div className="absolute -left-4 -top-4 hidden h-full w-full border border-gold/40 lg:block" />
        <img
          src={atelier}
          alt="A perfumer blending essences at the atelier bench"
          loading="lazy"
          width={900}
          height={1125}
          className="relative aspect-[4/5] w-full object-cover"
        />
      </Reveal>
      <Reveal>
        <p className="eyebrow">About Our Brand</p>
        <h2 className="mt-5 text-4xl sm:text-5xl lg:text-6xl">
          A House Devoted to <span className="text-gold-gradient italic">Rare Essence</span>
        </h2>
        <div className="hairline mt-6 w-24" />
        <p className="mt-8 leading-relaxed text-muted-foreground">
          UM Perfume began with a simple conviction: that a fragrance should be composed the way a
          jeweller sets a stone, slowly and with complete attention. Every formula starts from one
          extraordinary raw material and is built outward, note by note, until nothing more can be
          removed.
        </p>
        <p className="mt-5 leading-relaxed text-muted-foreground">
          Our perfumers work in small batches, letting each blend rest for weeks before it is poured
          by hand into heavy glass. The result is scent with depth and presence, made for those who
          prefer to be remembered rather than noticed.
        </p>
        <p className="mt-8 font-display text-3xl italic text-gold">The House of UM</p>
        {showLink && (
          <Button asChild variant="gold-outline" size="xl" className="mt-8">
            <Link to="/about">Read Our Story</Link>
          </Button>
        )}
      </Reveal>
    </section>
  );
}
