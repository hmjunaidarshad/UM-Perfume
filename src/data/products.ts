// Oud Royal
import oudImage1 from "@/assets/oud-royal/image1.jpg";
import oudImage2 from "@/assets/oud-royal/image1.jpg";
import oudImage3 from "@/assets/oud-royal/image1.jpg";
import oudImage4 from "@/assets/oud-royal/image1.jpg";

// Noir Absolu
import noirImage1 from "@/assets/noir-absolu/image1.jpg";
import noirImage2 from "@/assets/noir-absolu/image1.jpg";
import noirImage3 from "@/assets/noir-absolu/image1.jpg";
import noirImage4 from "@/assets/noir-absolu/image1.jpg";

// Rose Impériale
import roseImage1 from "@/assets/rose-imperiale/image1.jpg";
import roseImage2 from "@/assets/rose-imperiale/image1.jpg";
import roseImage3 from "@/assets/rose-imperiale/image1.jpg";
import roseImage4 from "@/assets/rose-imperiale/image1.jpg";

// Ambre Éternel
import ambreImage1 from "@/assets/ambre-eternel/image1.jpg";
import ambreImage2 from "@/assets/ambre-eternel/image1.jpg";
import ambreImage3 from "@/assets/ambre-eternel/image1.jpg";
import ambreImage4 from "@/assets/ambre-eternel/image1.jpg";

// Or Sultan
import sultanImage1 from "@/assets/or-sultan/image1.jpg";
import sultanImage2 from "@/assets/or-sultan/image1.jpg";
import sultanImage3 from "@/assets/or-sultan/image1.jpg";
import sultanImage4 from "@/assets/or-sultan/image1.jpg";

// Velours Blanc
import veloursImage1 from "@/assets/velours-blanc/image1.jpg";
import veloursImage2 from "@/assets/velours-blanc/image1.jpg";
import veloursImage3 from "@/assets/velours-blanc/image1.jpg";
import veloursImage4 from "@/assets/velours-blanc/image1.jpg";

// Cuir Sauvage
import cuirImage1 from "@/assets/cuir-sauvage/image1.jpg";
import cuirImage2 from "@/assets/cuir-sauvage/image1.jpg";
import cuirImage3 from "@/assets/cuir-sauvage/image1.jpg";
import cuirImage4 from "@/assets/cuir-sauvage/image1.jpg";

// Santal Mystique
import santalImage1 from "@/assets/santal-mystique/image1.jpg";
import santalImage2 from "@/assets/santal-mystique/image1.jpg";
import santalImage3 from "@/assets/santal-mystique/image1.jpg";
import santalImage4 from "@/assets/santal-mystique/image1.jpg";
// ========================================================
// import ambre from "@/assets/ambre-eternel.jpg";
import colLuxury from "@/assets/col-luxury.jpg";
import colMen from "@/assets/col-men.jpg";
import colOud from "@/assets/col-oud.jpg";
import colUnisex from "@/assets/col-unisex.jpg";
import colWomen from "@/assets/col-women.jpg";
// import cuir from "@/assets/cuir-sauvage.jpg";
// import noir from "@/assets/noir-absolu.jpg";
// import sultan from "@/assets/or-sultan.jpg";
// import oud from "@/assets/oud-royal.jpg";
// import rose from "@/assets/rose-imperiale.jpg";
// import santal from "@/assets/santal-mystique.jpg";
// import velours from "@/assets/velours-blanc.jpg";

import type { Collection, Product, Review } from "./types";

// Sample catalogue. Replaced by the Laravel API once VITE_API_URL is set (see src/lib/api.ts).
export const sampleProducts: Product[] = [
  {
    id: "p-oud-royal",
    slug: "oud-royal",
    name: "Oud Royal",
    family: "Smoky Oud",
    concentration: "Extrait de Parfum",
    category: "oud",
    price: 285,
    size: "100 ml",
    rating: 4.9,
    reviewCount: 214,
    image: oudImage1,
    gallery: [oudImage1, oudImage2, oudImage3, oudImage4],
    tagline: "Aged agarwood, saffron and slow-burning incense.",
    description:
      "A regal composition built around aged agarwood. Saffron and black pepper open with a dry spark, giving way to Damask rose and incense before settling into a deep trail of oud, amber and smoked leather that lasts from dusk until morning.",
    notes: {
      top: ["Saffron", "Black Pepper", "Bergamot"],
      heart: ["Damask Rose", "Incense", "Patchouli"],
      base: ["Aged Oud", "Amber", "Smoked Leather"],
    },
    bottle: { liquid: "#5a1e06", glass: "clear", cap: "#D4AF37" },
    featured: true,
    badge: "Signature",
  },
  {
    id: "p-noir-absolu",
    slug: "noir-absolu",
    name: "Noir Absolu",
    family: "Woody Aromatic",
    concentration: "Eau de Parfum",
    category: "men",
    price: 165,
    size: "100 ml",
    rating: 4.8,
    reviewCount: 389,
    image: noirImage1,
    gallery: [noirImage1, noirImage2, noirImage3, noirImage4],
    tagline: "Black cardamom over vetiver and dark woods.",
    description:
      "Sharp, composed and unmistakably tailored. Black cardamom and grapefruit cut through the opening, lavender and geranium bring a cool aromatic heart, and a base of vetiver, cedar and tonka leaves a dark, polished signature.",
    notes: {
      top: ["Black Cardamom", "Grapefruit", "Pink Pepper"],
      heart: ["Lavender", "Geranium", "Violet Leaf"],
      base: ["Vetiver", "Cedarwood", "Tonka Bean"],
    },
    bottle: { liquid: "#0b0b0b", glass: "black", cap: "#D4AF37" },
    featured: true,
    badge: "Bestseller",
  },
  {
    id: "p-rose-imperiale",
    slug: "rose-imperiale",
    name: "Rose Impériale",
    family: "Floral Chypre",
    concentration: "Eau de Parfum",
    category: "women",
    price: 175,
    size: "75 ml",
    rating: 4.9,
    reviewCount: 302,
    image: roseImage1,
    gallery: [roseImage1, roseImage2, roseImage3, roseImage4],
    tagline: "Velvet rose, lychee and a whisper of musk.",
    description:
      "A portrait of the rose in full bloom. Lychee and pink pepper lend a luminous opening, Turkish rose and peony unfold at the heart, and white musk with soft patchouli keeps the trail close to the skin, elegant and assured.",
    notes: {
      top: ["Lychee", "Pink Pepper", "Mandarin"],
      heart: ["Turkish Rose", "Peony", "Magnolia"],
      base: ["White Musk", "Patchouli", "Cashmere Wood"],
    },
    bottle: { liquid: "#c9828a", glass: "clear", cap: "#D4AF37" },
    featured: true,
  },
  {
    id: "p-ambre-eternel",
    slug: "ambre-eternel",
    name: "Ambre Éternel",
    family: "Amber Oriental",
    concentration: "Eau de Parfum",
    category: "unisex",
    price: 195,
    size: "100 ml",
    rating: 4.7,
    reviewCount: 176,
    image: ambreImage1,
    gallery: [ambreImage1, ambreImage2, ambreImage3, ambreImage4],
    tagline: "Golden resin, vanilla and warm labdanum.",
    description:
      "Warmth captured in glass. Bergamot and cinnamon give way to labdanum and benzoin, glowing like resin in candlelight, before a base of Madagascar vanilla and sandalwood wraps the skin for hours.",
    notes: {
      top: ["Bergamot", "Cinnamon", "Elemi"],
      heart: ["Labdanum", "Benzoin", "Orange Blossom"],
      base: ["Madagascar Vanilla", "Sandalwood", "Amber"],
    },
    bottle: { liquid: "#c9801c", glass: "clear", cap: "#D4AF37" },
    featured: true,
  },
  {
    id: "p-or-sultan",
    slug: "or-sultan",
    name: "Or Sultan",
    family: "Opulent Oriental",
    concentration: "Extrait de Parfum",
    category: "luxury",
    price: 420,
    size: "50 ml",
    rating: 5,
    reviewCount: 87,
    image: sultanImage1,
    gallery: [sultanImage1, sultanImage2, sultanImage3, sultanImage4],
    tagline: "Our rarest extrait, poured in small batches.",
    description:
      "The crown of the house. Saffron and honeyed davana open onto Taif rose and orris butter, resting on a foundation of Cambodian oud, ambergris and vanilla absolute. Each bottle is numbered and presented in a lacquered coffret.",
    notes: {
      top: ["Saffron", "Davana", "Honey"],
      heart: ["Taif Rose", "Orris Butter", "Jasmine Sambac"],
      base: ["Cambodian Oud", "Ambergris", "Vanilla Absolute"],
    },
    bottle: { liquid: "#d99a1e", glass: "clear", cap: "#D4AF37" },
    featured: false,
    badge: "Limited",
  },
  {
    id: "p-velours-blanc",
    slug: "velours-blanc",
    name: "Velours Blanc",
    family: "White Musk Floral",
    concentration: "Eau de Parfum",
    category: "women",
    price: 150,
    size: "75 ml",
    rating: 4.6,
    reviewCount: 143,
    image: veloursImage1,
    gallery: [veloursImage1, veloursImage2, veloursImage3, veloursImage4],
    tagline: "Jasmine petals on clean, powdery musk.",
    description:
      "Soft as white velvet. Pear and aldehydes sparkle at the top, jasmine and tuberose bloom in the heart, and a cloud of white musk and iris settles into a refined, second-skin finish.",
    notes: {
      top: ["Pear", "Aldehydes", "Neroli"],
      heart: ["Jasmine", "Tuberose", "Lily of the Valley"],
      base: ["White Musk", "Iris", "Blond Woods"],
    },
    bottle: { liquid: "#efe9dc", glass: "frost", cap: "#D4AF37" },
    featured: false,
  },
  {
    id: "p-cuir-sauvage",
    slug: "cuir-sauvage",
    name: "Cuir Sauvage",
    family: "Leather Spicy",
    concentration: "Eau de Parfum",
    category: "men",
    price: 180,
    size: "100 ml",
    rating: 4.7,
    reviewCount: 198,
    image: cuirImage1,
    gallery: [cuirImage1, cuirImage2, cuirImage3, cuirImage4],
    tagline: "Supple leather, tobacco and smoked birch.",
    description:
      "Untamed yet impeccably finished. Juniper and nutmeg open with a dry crackle, tobacco leaf and suede form a rich heart, and smoked birch with amber leaves the impression of a well-worn leather jacket.",
    notes: {
      top: ["Juniper", "Nutmeg", "Bitter Orange"],
      heart: ["Tobacco Leaf", "Suede", "Clary Sage"],
      base: ["Smoked Birch", "Amber", "Oakmoss"],
    },
    bottle: { liquid: "#8a4312", glass: "smoke", cap: "#4a2a17" },
    featured: false,
  },
  {
    id: "p-santal-mystique",
    slug: "santal-mystique",
    name: "Santal Mystique",
    family: "Creamy Woody",
    concentration: "Eau de Parfum",
    category: "unisex",
    price: 170,
    size: "100 ml",
    rating: 4.8,
    reviewCount: 231,
    image: santalImage1,
    gallery: [santalImage1, santalImage2, santalImage3, santalImage4],
    tagline: "Creamy sandalwood, fig and cardamom.",
    description:
      "Meditative and quietly magnetic. Green fig and cardamom brighten the opening, iris and papyrus add a dry, papery heart, and Australian sandalwood melts into the skin with a creamy, lingering calm.",
    notes: {
      top: ["Green Fig", "Cardamom", "Bergamot"],
      heart: ["Iris", "Papyrus", "Violet"],
      base: ["Australian Sandalwood", "Cedar", "Musk"],
    },
    bottle: { liquid: "#d6b765", glass: "clear", cap: "#5b3a22" },
    featured: false,
  },
];

export const sampleCollections: Collection[] = [
  {
    id: "men",
    name: "Men's Perfumes",
    description: "Tailored woods, leather and spice.",
    image: colMen,
  },
  {
    id: "women",
    name: "Women's Perfumes",
    description: "Radiant florals and soft musks.",
    image: colWomen,
  },
  {
    id: "unisex",
    name: "Unisex Perfumes",
    description: "Scents without boundaries.",
    image: colUnisex,
  },
  {
    id: "oud",
    name: "Oud Collection",
    description: "Rare agarwood, deep and smoky.",
    image: colOud,
  },
  {
    id: "luxury",
    name: "Luxury Collection",
    description: "Numbered extraits in limited batches.",
    image: colLuxury,
  },
];

export const sampleReviews: Review[] = [
  {
    id: "r1",
    name: "Layla Hassan",
    location: "Dubai",
    rating: 5,
    quote:
      "Oud Royal is the first oud I have worn that feels refined rather than loud. I still catch it on my scarf two days later.",
    product: "Oud Royal",
  },
  {
    id: "r2",
    name: "James Whitmore",
    location: "London",
    rating: 5,
    quote:
      "Noir Absolu has become my signature. Colleagues ask what I am wearing every single week, and the bottle looks superb on the shelf.",
    product: "Noir Absolu",
  },
  {
    id: "r3",
    name: "Sofia Marchetti",
    location: "Milan",
    rating: 5,
    quote:
      "The packaging alone felt like opening a gift from a jeweller. Rose Impériale is soft, modern and lasts through a full day.",
    product: "Rose Impériale",
  },
  {
    id: "r4",
    name: "Omar Siddiqui",
    location: "Lahore",
    rating: 4,
    quote:
      "Ambre Éternel is warm without being heavy. Delivery was quick and the sample vial included was a thoughtful touch.",
    product: "Ambre Éternel",
  },
  {
    id: "r5",
    name: "Claire Dubois",
    location: "Paris",
    rating: 5,
    quote:
      "Santal Mystique is quiet luxury in a bottle. Creamy, calm and impossible to stop smelling on my wrist.",
    product: "Santal Mystique",
  },
];
