import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { SectionHeading } from "@/components/SectionHeading";
import { CollectionsGrid } from "@/components/home/CollectionsGrid";
import { RouteError, RouteNotFound } from "@/components/layout/RouteStates";
import { collectionsQuery } from "@/lib/api";

export const Route = createFileRoute("/collections")({
  loader: ({ context }) => context.queryClient.ensureQueryData(collectionsQuery),
  head: () => ({
    meta: [
      { title: "Our Collections | UM Perfume" },
      {
        name: "description",
        content:
          "Explore the UM Perfume collections: men's, women's and unisex perfumes, the Oud Collection and the Luxury Collection.",
      },
      { property: "og:title", content: "Our Collections | UM Perfume" },
      {
        property: "og:description",
        content: "Five families of scent, from tailored woods to the rarest oud.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CollectionsPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function CollectionsPage() {
  const { data: collections } = useSuspenseQuery(collectionsQuery);
  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-32 lg:px-10 lg:pt-40">
      <SectionHeading
        as="h1"
        eyebrow="Our Collections"
        title="Find Your Signature"
        description="Five families of scent, from tailored woods to the rarest oud."
      />
      <div className="mt-14">
        <CollectionsGrid collections={collections} />
      </div>
    </div>
  );
}
