export type CategoryId = "men" | "women" | "unisex" | "oud" | "luxury";

export interface BottleStyle {
  /** Colour of the fragrance inside the bottle. */
  liquid: string;
  glass: "clear" | "smoke" | "black" | "frost";
  cap: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Fragrance type shown on cards, e.g. "Woody Aromatic". */
  family: string;
  concentration: string;
  category: CategoryId;
  price: number;
  size: string;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  tagline: string;
  description: string;
  notes: { top: string[]; heart: string[]; base: string[] };
  bottle: BottleStyle;
  featured: boolean;
  badge?: string;
}

export interface Collection {
  id: CategoryId;
  name: string;
  description: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  quote: string;
  product: string;
}

export interface OrderInput {
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: "cod" | "card";
  items: { productId: string; quantity: number; unitPrice: number }[];
  total: number;
}

export interface OrderConfirmation {
  orderNumber: string;
}
