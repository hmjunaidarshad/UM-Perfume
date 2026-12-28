import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter, Youtube } from "lucide-react";

import { Logo } from "./Logo";

const QUICK_LINKS = [
  { to: "/shop", label: "Shop All" },
  { to: "/collections", label: "Collections" },
  { to: "/about", label: "Our Story" },
  { to: "/wishlist", label: "Wishlist" },
  { to: "/cart", label: "Shopping Bag" },
] as const;

const CATEGORIES = [
  { id: "men", label: "Men's Perfumes" },
  { id: "women", label: "Women's Perfumes" },
  { id: "unisex", label: "Unisex Perfumes" },
  { id: "oud", label: "Oud Collection" },
  { id: "luxury", label: "Luxury Collection" },
] as const;

const SOCIAL = [
  { href: "https://www.instagram.com/", label: "Instagram", icon: Instagram },
  { href: "https://www.facebook.com/", label: "Facebook", icon: Facebook },
  { href: "https://x.com/", label: "X", icon: Twitter },
  { href: "https://www.youtube.com/", label: "YouTube", icon: Youtube },
];

const heading = "text-[0.7rem] uppercase tracking-[0.3em] text-gold";
const link = "text-sm text-muted-foreground transition-colors hover:text-gold";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-10">
        <div>
          <Logo className="items-start" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
            A house of fine fragrance. Rare essences, composed with patience and poured by hand for
            those who wish to be remembered.
          </p>
          <ul className="mt-6 flex gap-3">
            {SOCIAL.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon className="size-4" strokeWidth={1.5} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Quick links">
          <h2 className={heading} style={{ fontFamily: "var(--font-sans)" }}>
            Quick Links
          </h2>
          <ul className="mt-6 space-y-3">
            {QUICK_LINKS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Shop categories">
          <h2 className={heading} style={{ fontFamily: "var(--font-sans)" }}>
            Shop
          </h2>
          <ul className="mt-6 space-y-3">
            {CATEGORIES.map((item) => (
              <li key={item.id}>
                <Link to="/shop" search={{ category: item.id }} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading} style={{ fontFamily: "var(--font-sans)" }}>
            Contact
          </h2>
          <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} />
              <a
                href="https://www.google.com/maps/search/?api=1&query=12+Rue+de+la+Paix,+75002+Paris,+France"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-gold"
              >
                12 Rue de la Paix, 75002 Paris, France
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} />
              <a href="tel:+923122243045" className="hover:text-gold">
                +92 312 2243045
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.5} />
              <a href="mailto:um.perfume@gmail.com" className="hover:text-gold">
                um.perfume@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-muted-foreground sm:flex-row lg:px-10">
          <p>© 2026 UM Perfume. All rights reserved.</p>
          <p className="uppercase tracking-[0.3em]">Maison de Haute Parfumerie</p>
        </div>
      </div>
    </footer>
  );
}
