import { useMutation } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { z } from "zod";

import { SectionHeading } from "@/components/SectionHeading";
import { OrderSummary } from "@/components/shop/OrderSummary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { submitOrder } from "@/lib/api";
import { useShop, type CartLine } from "@/store/shop";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout | UM Perfume" },
      { name: "description", content: "Complete your UM Perfume order." },
      { property: "og:title", content: "Checkout | UM Perfume" },
      { property: "og:description", content: "Complete your UM Perfume order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

const customerSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  phone: z.string().trim().min(6, "Please enter a phone number.").max(30),
  address: z.string().trim().min(4, "Please enter your street address.").max(200),
  city: z.string().trim().min(2, "Please enter your city.").max(100),
  postalCode: z.string().trim().min(2, "Please enter your postal code.").max(20),
  country: z.string().trim().min(2, "Please enter your country.").max(100),
});

type Customer = z.infer<typeof customerSchema>;
type Field = keyof Customer;

const FIELDS: { name: Field; label: string; type: string; autoComplete: string; wide?: boolean }[] =
  [
    { name: "name", label: "Full name", type: "text", autoComplete: "name", wide: true },
    { name: "email", label: "Email", type: "email", autoComplete: "email" },
    { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
    {
      name: "address",
      label: "Street address",
      type: "text",
      autoComplete: "street-address",
      wide: true,
    },
    { name: "city", label: "City", type: "text", autoComplete: "address-level2" },
    { name: "postalCode", label: "Postal code", type: "text", autoComplete: "postal-code" },
    { name: "country", label: "Country", type: "text", autoComplete: "country-name", wide: true },
  ];

const EMPTY: Customer = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
  country: "",
};

interface PlacedOrder {
  orderNumber: string;
  lines: CartLine[];
  total: number;
  email: string;
}

function CheckoutPage() {
  const { lines, subtotal, ready, clear } = useShop();
  const [values, setValues] = useState<Customer>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [payment, setPayment] = useState<"cod" | "card">("cod");
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);

  const order = useMutation({ mutationFn: submitOrder });

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const parsed = customerSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as Field | undefined;
        if (field && !next[field]) next[field] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    const snapshot = { lines, total: subtotal };
    order.mutate(
      {
        customer: parsed.data,
        paymentMethod: payment,
        items: lines.map((line) => ({
          productId: line.product.id,
          quantity: line.quantity,
          unitPrice: line.product.price,
        })),
        total: subtotal,
      },
      {
        onSuccess: (confirmation) => {
          setPlaced({
            ...snapshot,
            orderNumber: confirmation.orderNumber,
            email: parsed.data.email,
          });
          clear();
          window.scrollTo({ top: 0 });
        },
      },
    );
  };

  if (placed) {
    return (
      <div className="mx-auto max-w-3xl px-5 pb-24 pt-32 lg:pt-40">
        <div className="text-center">
          <span className="mx-auto flex size-16 items-center justify-center rounded-full border border-gold text-gold">
            <Check className="size-7" strokeWidth={1.5} />
          </span>
          <p className="eyebrow mt-8">Order Confirmed</p>
          <h1 className="mt-5 text-5xl">Thank you for your order</h1>
          <p className="mt-5 text-muted-foreground">
            Order <span className="text-gold">{placed.orderNumber}</span>. A confirmation will be
            sent to {placed.email}.
          </p>
        </div>
        <div className="mt-12">
          <OrderSummary lines={placed.lines} total={placed.total} />
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="gold" size="xl">
            <Link to="/shop">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-32 lg:px-10 lg:pt-40">
      <SectionHeading as="h1" eyebrow="Secure Checkout" title="Checkout" />
      {!ready ? (
        <div
          className="mx-auto mt-16 h-40 max-w-md animate-shimmer"
          role="status"
          aria-label="Loading checkout"
        />
      ) : lines.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="font-display text-3xl">Your bag is empty</p>
          <p className="mt-3 text-sm text-muted-foreground">
            Add a perfume to your bag before checking out.
          </p>
          <Button asChild variant="gold" size="xl" className="mt-8">
            <Link to="/shop">Shop Now</Link>
          </Button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="mt-14 grid gap-10 lg:grid-cols-[1fr_400px]">
          <div className="space-y-12">
            <fieldset>
              <legend className="font-display text-3xl">Delivery Details</legend>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {FIELDS.map((field) => {
                  const error = errors[field.name];
                  return (
                    <div key={field.name} className={field.wide ? "sm:col-span-2" : undefined}>
                      <Label
                        htmlFor={field.name}
                        className="text-xs uppercase tracking-[0.2em] text-muted-foreground"
                      >
                        {field.label}
                      </Label>
                      <Input
                        id={field.name}
                        name={field.name}
                        type={field.type}
                        autoComplete={field.autoComplete}
                        value={values[field.name]}
                        onChange={(event) => {
                          setValues((current) => ({
                            ...current,
                            [field.name]: event.target.value,
                          }));
                          if (error) setErrors(({ [field.name]: _cleared, ...rest }) => rest);
                        }}
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? `${field.name}-error` : undefined}
                        className="mt-2 h-12 rounded-none border-input bg-surface focus-visible:ring-gold"
                      />
                      {error && (
                        <p id={`${field.name}-error`} className="mt-2 text-sm text-destructive">
                          {error}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-display text-3xl">Payment</legend>
              <RadioGroup
                value={payment}
                onValueChange={(value) => setPayment(value === "card" ? "card" : "cod")}
                className="mt-6 grid gap-3"
              >
                {[
                  { id: "cod", title: "Cash on Delivery", text: "Pay when your order arrives." },
                  {
                    id: "card",
                    title: "Credit or Debit Card",
                    text: "You will receive a secure payment link by email.",
                  },
                ].map((option) => (
                  <Label
                    key={option.id}
                    htmlFor={`pay-${option.id}`}
                    className="flex cursor-pointer items-start gap-4 border border-border bg-surface p-5 transition-colors has-[[data-state=checked]]:border-gold"
                  >
                    <RadioGroupItem id={`pay-${option.id}`} value={option.id} className="mt-1" />
                    <span>
                      <span className="block font-display text-xl">{option.title}</span>
                      <span className="mt-1 block text-sm font-light text-muted-foreground">
                        {option.text}
                      </span>
                    </span>
                  </Label>
                ))}
              </RadioGroup>
              <p className="mt-4 text-xs text-muted-foreground">
                This is a demonstration checkout. No payment is taken and no order is dispatched.
              </p>
            </fieldset>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <OrderSummary lines={lines} total={subtotal}>
              <Button
                type="submit"
                variant="gold"
                size="xl"
                className="mt-7 w-full"
                disabled={order.isPending}
              >
                {order.isPending ? "Placing Order" : "Place Order"}
              </Button>
              {order.isError && (
                <p className="mt-3 text-sm text-destructive" role="alert">
                  We could not place your order. Please try again.
                </p>
              )}
            </OrderSummary>
          </div>
        </form>
      )}
    </div>
  );
}
