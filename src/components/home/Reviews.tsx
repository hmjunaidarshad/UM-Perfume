import { ChevronLeft, ChevronRight, Pause, Play, Quote } from "lucide-react";
import { useEffect, useState } from "react";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Rating } from "@/components/shop/Rating";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import type { Review } from "@/data/types";
import { prefersReducedMotion } from "@/lib/gsap";

const control =
  "flex size-11 cursor-pointer items-center justify-center border border-border text-gold transition-colors hover:border-gold hover:bg-gold hover:text-primary-foreground";

export function Reviews({ reviews }: { reviews: Review[] }) {
  const [api, setApi] = useState<CarouselApi>();
  const [playing, setPlaying] = useState(false);

  // Auto-advance only for visitors who have not asked for reduced motion.
  useEffect(() => {
    setPlaying(!prefersReducedMotion());
  }, []);

  useEffect(() => {
    if (!api || !playing) return;
    const timer = window.setInterval(() => api.scrollNext(), 5000);
    return () => window.clearInterval(timer);
  }, [api, playing]);

  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <SectionHeading eyebrow="Customer Reviews" title="Worn and Remembered" />
        </Reveal>
        <Reveal className="mt-14">
          <Carousel
            setApi={setApi}
            opts={{ loop: true, align: "start", duration: 40 }}
            aria-label="Customer reviews"
          >
            <CarouselContent className="-ml-6">
              {reviews.map((review) => (
                <CarouselItem key={review.id} className="pl-6 md:basis-1/2 lg:basis-1/3">
                  <figure className="flex h-full flex-col border border-border bg-background p-8">
                    <Quote className="size-7 text-gold/60" strokeWidth={1} />
                    <blockquote className="mt-6 flex-1 font-display text-2xl leading-snug text-foreground">
                      {review.quote}
                    </blockquote>
                    <Rating value={review.rating} className="mt-8" />
                    <figcaption className="mt-4">
                      <p className="text-sm text-foreground">{review.name}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                        {review.location} · {review.product}
                      </p>
                    </figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="mt-8 flex justify-center gap-3">
            <button
              type="button"
              className={control}
              onClick={() => api?.scrollPrev()}
              aria-label="Previous review"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              className={control}
              onClick={() => setPlaying((value) => !value)}
              aria-label={playing ? "Pause reviews" : "Play reviews"}
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
            <button
              type="button"
              className={control}
              onClick={() => api?.scrollNext()}
              aria-label="Next review"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
