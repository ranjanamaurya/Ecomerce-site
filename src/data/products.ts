const u = (path: string) =>
  `https://images.unsplash.com/${path}?w=900&q=85`;

/** Three views for gallery UI (same asset—avoids broken alternate CDN ids). */
function gallery(path: string): string[] {
  const x = u(path);
  return [x, x, x];
}

export type Category = "men" | "women" | "kids";

export const PRODUCT_SIZES = ["S", "M", "L", "XL"] as const;
export type ProductSize = (typeof PRODUCT_SIZES)[number];

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  description: string;
  tag: string;
};

/** Dummy catalog keyed by id */
export const productsById: Record<string, Product> = {
  "m-oxford": {
    id: "m-oxford",
    name: "Oxford Button-Down",
    category: "men",
    price: 68,
    mrp: 99,
    rating: 4.3,
    reviewCount: 842,
    tag: "Shirts",
    image: u("photo-1602810318383-e386cc2a3ccf"),
    images: gallery("photo-1602810318383-e386cc2a3ccf"),
    description:
      "Crisp cotton oxford with a relaxed collar. Easy to dress up or down.",
  },
  "m-chinos": {
    id: "m-chinos",
    name: "Slim Chinos",
    category: "men",
    price: 89,
    mrp: 129,
    rating: 4.5,
    reviewCount: 1203,
    tag: "Pants",
    image: u("photo-1473966968600-fa801b869a1a"),
    images: gallery("photo-1473966968600-fa801b869a1a"),
    description:
      "Stretch cotton chinos with a tailored leg. Navy goes with everything.",
  },
  "m-bomber": {
    id: "m-bomber",
    name: "Lightweight Bomber",
    category: "men",
    price: 128,
    mrp: 189,
    rating: 4.6,
    reviewCount: 556,
    tag: "Outerwear",
    image: u("photo-1551028719-00167b16eac5"),
    images: gallery("photo-1551028719-00167b16eac5"),
    description:
      "Water-resistant shell with ribbed cuffs. Your year-round layer.",
  },
  "m-tee": {
    id: "m-tee",
    name: "Heavyweight Tee",
    category: "men",
    price: 38,
    mrp: 59,
    rating: 4.4,
    reviewCount: 2104,
    tag: "Basics",
    image: u("photo-1521572163474-6864f9cf17ab"),
    images: gallery("photo-1521572163474-6864f9cf17ab"),
    description:
      "280gsm organic cotton. Boxy fit, garment-dyed for depth of color.",
  },
  "m-wool": {
    id: "m-wool",
    name: "Merino Crewneck",
    category: "men",
    price: 98,
    mrp: 149,
    rating: 4.5,
    reviewCount: 431,
    tag: "Knitwear",
    image: u("photo-1434389677669-e08b4cac3105"),
    images: gallery("photo-1434389677669-e08b4cac3105"),
    description:
      "Fine merino wool, temperature regulating. Soft enough to wear against skin.",
  },
  "m-denim": {
    id: "m-denim",
    name: "Slim Selvedge Denim",
    category: "men",
    price: 145,
    mrp: 199,
    rating: 4.7,
    reviewCount: 989,
    tag: "Denim",
    image: u("photo-1542272604-787c3835535d"),
    images: gallery("photo-1542272604-787c3835535d"),
    description:
      "Japanese selvedge denim with a medium rise. Breaks in beautifully.",
  },
  "w-linen": {
    id: "w-linen",
    name: "Linen Midi Dress",
    category: "women",
    price: 112,
    mrp: 159,
    rating: 4.4,
    reviewCount: 672,
    tag: "Dresses",
    image: u("photo-1595777457583-95e059d581b8"),
    images: gallery("photo-1595777457583-95e059d581b8"),
    description:
      "Breathable European linen with side slits. Effortless warm-weather staple.",
  },
  "w-blazer": {
    id: "w-blazer",
    name: "Structured Blazer",
    category: "women",
    price: 168,
    mrp: 249,
    rating: 4.5,
    reviewCount: 314,
    tag: "Tailoring",
    image: u("photo-1591369822096-ffd140ec948f"),
    images: gallery("photo-1591369822096-ffd140ec948f"),
    description:
      "Single-breasted wool blend with sharp shoulders. Office to evening.",
  },
  "w-knit": {
    id: "w-knit",
    name: "Ribbed Knit Set",
    category: "women",
    price: 94,
    mrp: 139,
    rating: 4.2,
    reviewCount: 156,
    tag: "Knitwear",
    image: u("photo-1576566588028-4147f3842f27"),
    images: gallery("photo-1576566588028-4147f3842f27"),
    description:
      "Matching ribbed top and skirt in a soft viscose blend.",
  },
  "w-coat": {
    id: "w-coat",
    name: "Wool Wrap Coat",
    category: "women",
    price: 248,
    mrp: 349,
    rating: 4.6,
    reviewCount: 228,
    tag: "Outerwear",
    image: u("photo-1539533018447-63fcce2678e3"),
    images: gallery("photo-1539533018447-63fcce2678e3"),
    description:
      "Double-face wool with a self-tie belt. Hits mid-calf.",
  },
  "w-jeans": {
    id: "w-jeans",
    name: "High-Rise Straight Jeans",
    category: "women",
    price: 98,
    mrp: 149,
    rating: 4.5,
    reviewCount: 1842,
    tag: "Denim",
    image: u("photo-1515886657613-9f3515b0c78f"),
    images: gallery("photo-1515886657613-9f3515b0c78f"),
    description:
      "Vintage-inspired straight leg with a hint of stretch for comfort.",
  },
  "w-blouse": {
    id: "w-blouse",
    name: "Silk Charmeuse Blouse",
    category: "women",
    price: 118,
    mrp: 179,
    rating: 4.4,
    reviewCount: 507,
    tag: "Tops",
    image: u("photo-1564257631407-4deb1f99d992"),
    images: gallery("photo-1564257631407-4deb1f99d992"),
    description:
      "Bias-cut silk with covered buttons. Fluid drape, subtle sheen.",
  },
  "k-hoodie": {
    id: "k-hoodie",
    name: "Fleece Zip Hoodie",
    category: "kids",
    price: 36,
    mrp: 49,
    rating: 4.6,
    reviewCount: 412,
    tag: "Kids",
    image: u("photo-1519238263530-99bdd11df2ea"),
    images: gallery("photo-1519238263530-99bdd11df2ea"),
    description:
      "Cozy fleece with reinforced seams. Machine washable and playground-ready.",
  },
  "k-tee": {
    id: "k-tee",
    name: "Graphic Tee Pack",
    category: "kids",
    price: 28,
    mrp: 39,
    rating: 4.3,
    reviewCount: 889,
    tag: "Kids",
    image: u("photo-1503454537195-1dcabb73ffb9"),
    images: gallery("photo-1503454537195-1dcabb73ffb9"),
    description:
      "Soft cotton two-pack with playful prints. Tag-free neck for comfort.",
  },
  "k-dress": {
    id: "k-dress",
    name: "Pleated Party Dress",
    category: "kids",
    price: 42,
    mrp: 65,
    rating: 4.5,
    reviewCount: 203,
    tag: "Kids",
    image: u("photo-1506629082955-511b1aa562c8"),
    images: gallery("photo-1506629082955-511b1aa562c8"),
    description:
      "Soft lined bodice with twirl-ready skirt. Easy back zipper.",
  },
  "k-short": {
    id: "k-short",
    name: "Cotton Cargo Shorts",
    category: "kids",
    price: 26,
    mrp: 38,
    rating: 4.1,
    reviewCount: 96,
    tag: "Kids",
    image: u("photo-1544377193-33dcf4d68fb5"),
    images: gallery("photo-1544377193-33dcf4d68fb5"),
    description:
      "Durable cotton twill with adjustable waist. Built for summer adventures.",
  },
};

export const products = Object.values(productsById);

export function getProduct(id: string): Product | undefined {
  return productsById[id];
}

export function categoryLabel(c: Category): string {
  if (c === "men") return "Men";
  if (c === "women") return "Women";
  return "Kids";
}

export function discountPercent(product: Product): number {
  if (product.mrp <= 0) return 0;
  return Math.max(0, Math.round((1 - product.price / product.mrp) * 100));
}
