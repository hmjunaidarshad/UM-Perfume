import { Link, useRouter } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="mt-5 text-4xl">This page could not be loaded</h1>
      <p className="mt-4 text-sm text-muted-foreground">Please try again in a moment.</p>
      <Button
        variant="gold"
        size="xl"
        className="mt-8"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Try Again
      </Button>
    </div>
  );
}

export function RouteNotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="eyebrow">Not found</p>
      <h1 className="mt-5 text-4xl">This fragrance has slipped away</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        The page you are looking for does not exist or has moved.
      </p>
      <Button asChild variant="gold" size="xl" className="mt-8">
        <Link to="/shop">Browse the Collection</Link>
      </Button>
    </div>
  );
}
