import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { Reveal } from "@/components/Reveal";
import { RouteError, RouteNotFound } from "@/components/layout/RouteStates";
import { ProductCard } from "@/components/shop/ProductCard";
import { ProductExperience } from "@/components/shop/ProductExperience";
import { productQuery, productsQuery } from "@/lib/api";

export const Route = createFileRoute("/product/$slug")({
  loader: async ({ context, params }) => {
    const [product] = await Promise.all([
      context.queryClient.ensureQueryData(productQuery(params.slug)),
      context.queryClient.ensureQueryData(productsQuery),
    ]);
    if (!product) throw notFound();
    return { name: product.name, family: product.family, tagline: product.tagline };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Perfume | UM Perfume" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.name} | ${loaderData.family} | UM Perfume`;
    return {
      meta: [
        { title },
        { name: "description", content: `${loaderData.name} by UM Perfume. ${loaderData.tagline}` },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.tagline },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { data: product } = useSuspenseQuery(productQuery(slug));
  const { data: products } = useSuspenseQuery(productsQuery);

  if (!product) return <RouteNotFound />;

  const others = products.filter((item) => item.id !== product.id);
  const related = [
    ...others.filter((item) => item.category === product.category),
    ...others.filter((item) => item.category !== product.category),
  ].slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 lg:px-10 lg:pt-36">
      <nav
        aria-label="Breadcrumb"
        className="mb-10 flex flex-wrap items-center gap-2 text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground"
      >
        <Link to="/" className="hover:text-gold">
          Home
        </Link>
        <span aria-hidden>/</span>
        <Link to="/shop" className="hover:text-gold">
          Shop
        </Link>
        <span aria-hidden>/</span>
        <span className="text-gold">{product.name}</span>
      </nav>

      <ProductExperience product={product} heading="h1" />

      <section className="mt-28">
        <Reveal>
          <p className="eyebrow text-center">You May Also Like</p>
          <h2 className="mt-5 text-center text-4xl sm:text-5xl">Continue the Journey</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
