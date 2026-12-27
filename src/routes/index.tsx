import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { BrandStory } from "@/components/home/BrandStory";
import { CollectionsGrid } from "@/components/home/CollectionsGrid";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { FeaturedCollection } from "@/components/home/FeaturedCollection";
import { Hero } from "@/components/home/Hero";
import { Newsletter } from "@/components/home/Newsletter";
import { Reviews } from "@/components/home/Reviews";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { RouteError, RouteNotFound } from "@/components/layout/RouteStates";
import { collectionsQuery, productsQuery, reviewsQuery } from "@/lib/api";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(productsQuery),
      context.queryClient.ensureQueryData(collectionsQuery),
      context.queryClient.ensureQueryData(reviewsQuery),
    ]);
  },
  head: () => ({
    meta: [
      { title: "UM Perfume | Luxury Fragrance House" },
      {
        name: "description",
        content:
          "Discover UM Perfume: rare ouds, florals and ambers in heavy glass. Explore the collection in 3D and shop the house signatures.",
      },
      { property: "og:title", content: "UM Perfume | Luxury Fragrance House" },
      {
        property: "og:description",
        content:
          "Rare essences, composed with patience and poured by hand. Explore the collection in 3D.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function Index() {
  const { data: products } = useSuspenseQuery(productsQuery);
  const { data: collections } = useSuspenseQuery(collectionsQuery);
  const { data: reviews } = useSuspenseQuery(reviewsQuery);
  const featured = products.filter((product) => product.featured);
  const signature = featured[0] ?? products[0];

  return (
    <>
      {signature && <Hero product={signature} />}
      <FeaturedCollection products={featured} />
      <ExperienceSection products={featured} />
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Our Collections"
            title="Find Your Signature"
            description="Five families of scent, from tailored woods to the rarest oud."
          />
        </Reveal>
        <Reveal className="mt-14">
          <CollectionsGrid collections={collections} />
        </Reveal>
      </section>
      <div className="hairline mx-auto max-w-5xl" />
      <WhyChooseUs />
      <Reviews reviews={reviews} />
      <BrandStory />
      <div className="hairline mx-auto max-w-5xl" />
      <Newsletter />
    </>
  );
}
