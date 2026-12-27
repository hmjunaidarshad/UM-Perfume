import { useMutation } from "@tanstack/react-query";
import { Check } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";

import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { subscribeNewsletter } from "@/lib/api";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const subscribe = useMutation({ mutationFn: subscribeNewsletter });

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const value = email.trim();
    if (!EMAIL.test(value) || value.length > 255) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    subscribe.mutate(value);
  };

  return (
    <section className="relative overflow-hidden">
      <div className="glow-gold pointer-events-none absolute left-1/2 top-1/2 size-[70vmin] -translate-x-1/2 -translate-y-1/2" />
      <Reveal className="relative mx-auto max-w-2xl px-5 py-24 text-center lg:py-32">
        <p className="eyebrow">Newsletter</p>
        <h2 className="mt-5 text-4xl sm:text-5xl lg:text-6xl">Join the Inner Circle</h2>
        <div className="hairline mx-auto mt-6 w-24" />
        <p className="mt-6 text-muted-foreground">
          Be the first to receive exclusive offers, private previews and new fragrance
          announcements.
        </p>
        {subscribe.isSuccess ? (
          <p
            className="mt-10 inline-flex items-center gap-3 border border-gold/50 px-6 py-4 text-sm text-foreground"
            role="status"
          >
            <Check className="size-4 text-gold" />
            Thank you. You are on the list.
          </p>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-10">
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your email address"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "newsletter-error" : undefined}
                className="h-12 min-w-0 flex-1 border border-input bg-background/60 px-5 text-sm text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-hidden"
              />
              <Button type="submit" variant="gold" size="xl" disabled={subscribe.isPending}>
                {subscribe.isPending ? "Subscribing" : "Subscribe"}
              </Button>
            </div>
            {(error || subscribe.isError) && (
              <p
                id="newsletter-error"
                className="mt-3 text-left text-sm text-destructive"
                role="alert"
              >
                {error || "We could not subscribe you just now. Please try again."}
              </p>
            )}
          </form>
        )}
      </Reveal>
    </section>
  );
}
