import { Gem, Gift, Hourglass, ShieldCheck } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const REASONS = [
  {
    icon: Gem,
    title: "Premium Ingredients",
    text: "Natural absolutes and rare resins sourced directly from growers in Grasse, Taif and Assam.",
  },
  {
    icon: Hourglass,
    title: "Long-Lasting Fragrance",
    text: "High-concentration formulas, matured for weeks, that stay present from morning to night.",
  },
  {
    icon: Gift,
    title: "Elegant Packaging",
    text: "Heavy glass, weighted caps and a lacquered coffret, wrapped by hand for every order.",
  },
  {
    icon: ShieldCheck,
    title: "Authentic Quality",
    text: "Every bottle is batch-numbered and sealed in our atelier, guaranteed genuine.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-10 lg:py-32">
      <Reveal>
        <SectionHeading eyebrow="Why Choose Us" title="Crafted Without Compromise" />
      </Reveal>
      <Reveal
        stagger
        className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4"
      >
        {REASONS.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="group bg-background p-8 transition-colors duration-500 hover:bg-surface lg:p-10"
          >
            <Icon
              className="size-8 text-gold transition-transform duration-700 group-hover:-translate-y-1"
              strokeWidth={1}
            />
            <h3 className="mt-7 text-2xl">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
