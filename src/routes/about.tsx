import { Link, createFileRoute } from "@tanstack/react-router";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { BrandStory } from "@/components/home/BrandStory";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story | UM Perfume" },
      {
        name: "description",
        content:
          "The story of UM Perfume: a fragrance house devoted to rare essences, small batches and bottles poured by hand.",
      },
      { property: "og:title", content: "Our Story | UM Perfume" },
      {
        property: "og:description",
        content:
          "A fragrance house devoted to rare essences, small batches and bottles poured by hand.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const STEPS = [
  {
    step: "I",
    title: "Source",
    text: "We begin with one remarkable raw material, bought directly from the people who grow or distil it.",
  },
  {
    step: "II",
    title: "Compose",
    text: "Our perfumers build outward from that note, sometimes over hundreds of trials, until the formula is complete.",
  },
  {
    step: "III",
    title: "Mature",
    text: "Each batch rests for weeks so the composition can deepen before it is filtered and poured by hand.",
  },
];

function AboutPage() {
  return (
    <div className="pt-32 lg:pt-40">
      <div className="px-5">
        <SectionHeading
          as="h1"
          eyebrow="Our Story"
          title="The House of UM"
          description="Fragrance composed slowly, for those who prefer to be remembered rather than noticed."
        />
      </div>
      <BrandStory showLink={false} />
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
          <Reveal>
            <SectionHeading eyebrow="The Craft" title="From Essence to Bottle" />
          </Reveal>
          <Reveal stagger className="mt-14 grid gap-10 md:grid-cols-3">
            {STEPS.map((item) => (
              <div key={item.step} className="border-t border-gold/40 pt-8">
                <p className="font-display text-5xl text-gold">{item.step}</p>
                <h3 className="mt-5 text-3xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <WhyChooseUs />
      <div className="pb-24 text-center">
        <Button asChild variant="gold" size="xl">
          <Link to="/shop">Shop the Collection</Link>
        </Button>
      </div>
    </div>
  );
}
