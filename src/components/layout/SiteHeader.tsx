import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useShop } from "@/store/shop";

import { Logo } from "./Logo";

const NAV = [
  { to: "/shop", label: "Shop" },
  { to: "/collections", label: "Collections" },
  { to: "/about", label: "Our Story" },
] as const;

const iconButton =
  "relative flex size-10 cursor-pointer items-center justify-center text-foreground transition-colors hover:text-gold";

export function SiteHeader() {
  const { count, wishlist, setCartOpen } = useShop();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    const q = term.trim();
    setSearchOpen(false);
    setMenuOpen(false);
    setTerm("");
    void navigate({ to: "/shop", search: q ? { q } : {} });
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-500",
        scrolled || searchOpen
          ? "border-b border-border bg-background/90 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 lg:px-10">
        <div className="flex items-center">
          <button
            type="button"
            className={cn(iconButton, "lg:hidden")}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="size-5" strokeWidth={1.5} />
          </button>
          <nav className="hidden gap-9 lg:flex" aria-label="Main">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-[0.7rem] uppercase tracking-[0.3em] text-foreground/80 transition-colors hover:text-gold"
                activeProps={{ className: "text-gold" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <Logo />

        <div className="flex items-center justify-end gap-1">
          <button
            type="button"
            className={iconButton}
            onClick={() => setSearchOpen((open) => !open)}
            aria-expanded={searchOpen}
            aria-label={searchOpen ? "Close search" : "Search perfumes"}
          >
            {searchOpen ? (
              <X className="size-5" strokeWidth={1.5} />
            ) : (
              <Search className="size-5" strokeWidth={1.5} />
            )}
          </button>
          <Link
            to="/wishlist"
            className={cn(iconButton, "hidden sm:flex")}
            aria-label={`Wishlist, ${wishlist.length} saved`}
          >
            <Heart className="size-5" strokeWidth={1.5} />
            {wishlist.length > 0 && (
              <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-gold text-[0.6rem] font-medium text-primary-foreground">
                {wishlist.length}
              </span>
            )}
          </Link>
          <button
            type="button"
            className={iconButton}
            onClick={() => setCartOpen(true)}
            aria-label={`Open bag, ${count} items`}
          >
            <ShoppingBag className="size-5" strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-gold text-[0.6rem] font-medium text-primary-foreground">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {searchOpen && (
        <form onSubmit={submitSearch} className="border-t border-border" role="search">
          <div className="mx-auto flex max-w-3xl items-center gap-4 px-5 py-5">
            <Search className="size-5 shrink-0 text-gold" strokeWidth={1.5} />
            <input
              autoFocus
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="Search by name, note or fragrance type"
              aria-label="Search perfumes"
              className="min-w-0 flex-1 bg-transparent font-display text-2xl text-foreground placeholder:text-muted-foreground/60 focus:outline-hidden"
            />
            <button
              type="submit"
              className="cursor-pointer text-[0.7rem] uppercase tracking-[0.3em] text-gold hover:text-gold-soft"
            >
              Search
            </button>
          </div>
        </form>
      )}

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-[85vw] max-w-sm border-border bg-background">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
          <nav className="mt-14 flex flex-col gap-7" aria-label="Mobile">
            {[
              ...NAV,
              { to: "/wishlist", label: "Wishlist" } as const,
              { to: "/cart", label: "Shopping Bag" } as const,
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="font-display text-4xl text-foreground transition-colors hover:text-gold"
                activeProps={{ className: "text-gold" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hairline mt-10" />
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Maison de Haute Parfumerie
          </p>
        </SheetContent>
      </Sheet>
    </header>
  );
}
