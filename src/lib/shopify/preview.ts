import type { Product } from "./types";

const img = (filename: string) => encodeURI(`/images/${filename}`);

interface PreviewSeed {
  id: string;
  handle: string;
  title: string;
  productType: string;
  gender: "boys" | "girls";
  ageGroup: "2-4 Yrs" | "5-7 Yrs" | "8-10 Yrs" | "11-14 Yrs";
  collection:
    | "New Arrivals"
    | "Bestsellers"
    | "Trending"
    | "Everyday Essentials";
  price: string;
  mrp: string;
  color: string;
  images: string[];
  description: string;
}

const SEEDS: PreviewSeed[] = [
  {
    id: "preview-1",
    handle: "star-graphic-cotton-tee",
    title: "Star Graphic Cotton Tee",
    productType: "T-Shirts",
    gender: "boys",
    ageGroup: "5-7 Yrs",
    collection: "Bestsellers",
    price: "599",
    mrp: "899",
    color: "Black",
    images: [
      img("WhatsApp Image 2026-11-21 at 3.50.49 PM.jpeg"),
      img("WhatsApp Image 2026-11-21 at 3.50.49 PM (1).jpeg"),
    ],
    description:
      "Soft breathable 100% combed cotton tee designed for all-day comfort and playground movement.",
  },
  {
    id: "preview-2",
    handle: "sunny-hoodie-pullover",
    title: "Sunny Hoodie Pullover",
    productType: "Hoodies",
    gender: "girls",
    ageGroup: "8-10 Yrs",
    collection: "Trending",
    price: "1199",
    mrp: "1599",
    color: "Yellow",
    images: [
      img("WhatsApp Image 2026-11-21 at 3.55.35 PM.jpeg"),
      img("WhatsApp Image 2026-11-21 at 3.55.35 PM (1).jpeg"),
    ],
    description:
      "Brushed cotton-fleece hoodie with ribbed cuffs and roomy kangaroo pocket.",
  },
  {
    id: "preview-3",
    handle: "everyday-casual-shirt",
    title: "Everyday Casual Shirt",
    productType: "Shirts",
    gender: "boys",
    ageGroup: "5-7 Yrs",
    collection: "Everyday Essentials",
    price: "899",
    mrp: "1299",
    color: "White",
    images: [
      img("WhatsApp Image 2026-11-21 at 3.55.34 PM.jpeg"),
      img("WhatsApp Image 2026-11-21 at 3.55.34 PM (1).jpeg"),
    ],
    description:
      "Easy-button woven cotton shirt that stays crisp and comfortable all day.",
  },
  {
    id: "preview-4",
    handle: "playground-runner-sneakers",
    title: "Playground Runner Sneakers",
    productType: "Footwear",
    gender: "girls",
    ageGroup: "2-4 Yrs",
    collection: "Bestsellers",
    price: "1499",
    mrp: "1999",
    color: "Black",
    images: [
      img("WhatsApp Image 2026-11-21 at 3.55.35 PM (3).jpeg"),
      img("WhatsApp Image 2026-11-21 at 3.55.35 PM (4).jpeg"),
    ],
    description:
      "Lightweight non-slip sole with breathable mesh upper for active kids.",
  },
  {
    id: "preview-5",
    handle: "cosmic-dino-tee",
    title: "Cosmic Dino Graphic Tee",
    productType: "T-Shirts",
    gender: "boys",
    ageGroup: "2-4 Yrs",
    collection: "New Arrivals",
    price: "549",
    mrp: "799",
    color: "Blue",
    images: [
      img("WhatsApp Image 2026-11-21 at 3.50.49 PM (2).jpeg"),
      img("WhatsApp Image 2026-11-21 at 3.50.49 PM (3).jpeg"),
    ],
    description: "Playful cosmic print tee crafted with skin-safe water inks.",
  },
  {
    id: "preview-6",
    handle: "pastel-spark-hoodie",
    title: "Pastel Spark Zip Hoodie",
    productType: "Hoodies",
    gender: "girls",
    ageGroup: "11-14 Yrs",
    collection: "New Arrivals",
    price: "1299",
    mrp: "1799",
    color: "Pink",
    images: [
      img("WhatsApp Image 2026-11-21 at 3.55.34 PM (2).jpeg"),
      img("WhatsApp Image 2026-11-21 at 3.55.34 PM (3).jpeg"),
    ],
    description:
      "Relaxed-fit zip hoodie with soft jersey-lined hood for layered comfort.",
  },
  {
    id: "preview-7",
    handle: "varsity-bomber-jacket",
    title: "Varsity Bomber Jacket",
    productType: "Jackets",
    gender: "boys",
    ageGroup: "8-10 Yrs",
    collection: "Trending",
    price: "1699",
    mrp: "2299",
    color: "Black",
    images: [
      img("WhatsApp Image 2026-11-21 at 3.50.49 PM (4).jpeg"),
      img("WhatsApp Image 2026-11-21 at 3.50.49 PM (5).jpeg"),
    ],
    description:
      "Classic snap-button varsity jacket with striped ribbed trim.",
  },
  {
    id: "preview-8",
    handle: "easy-move-cargo-joggers",
    title: "Easy-Move Cargo Joggers",
    productType: "Bottomwear",
    gender: "boys",
    ageGroup: "11-14 Yrs",
    collection: "Everyday Essentials",
    price: "999",
    mrp: "1399",
    color: "Olive",
    images: [
      img("WhatsApp Image 2026-11-21 at 3.50.49 PM (6).jpeg"),
      img("WhatsApp Image 2026-11-21 at 3.50.49 PM (7).jpeg"),
    ],
    description:
      "Stretch-waistband cotton twill joggers with roomy utility pockets.",
  },
  {
    id: "preview-9",
    handle: "flutter-denim-overshirt",
    title: "Flutter Denim Overshirt",
    productType: "Shirts",
    gender: "girls",
    ageGroup: "5-7 Yrs",
    collection: "New Arrivals",
    price: "1099",
    mrp: "1499",
    color: "Blue",
    images: [
      img("WhatsApp Image 2026-11-21 at 3.55.34 PM (4).jpeg"),
      img("WhatsApp Image 2026-11-21 at 3.55.35 PM (2).jpeg"),
    ],
    description:
      "Soft-washed lightweight denim overshirt made for effortless layering.",
  },
  {
    id: "preview-10",
    handle: "cloud-cotton-joggers",
    title: "Cloud Cotton Lounge Joggers",
    productType: "Bottomwear",
    gender: "girls",
    ageGroup: "8-10 Yrs",
    collection: "Everyday Essentials",
    price: "849",
    mrp: "1199",
    color: "Cream",
    images: [
      img("WhatsApp Image 2026-11-21 at 3.55.35 PM (5).jpeg"),
      img("WhatsApp Image 2026-11-21 at 3.55.35 PM (6).jpeg"),
    ],
    description:
      "Ultra-soft French terry joggers with adjustable drawstring waist.",
  },
  {
    id: "preview-11",
    handle: "star-embroidered-cap",
    title: "Star Embroidered Cap",
    productType: "Accessories",
    gender: "boys",
    ageGroup: "8-10 Yrs",
    collection: "Bestsellers",
    price: "449",
    mrp: "699",
    color: "Yellow",
    images: [
      img("WhatsApp Image 2026-11-21 at 3.50.49 PM (8).jpeg"),
      img("WhatsApp Image 2026-11-21 at 3.50.49 PM (9).jpeg"),
    ],
    description:
      "Breathable cotton twill cap with adjustable back strap and star crest.",
  },
  {
    id: "preview-12",
    handle: "little-star-puffer-gilet",
    title: "Little Star Quilted Jacket",
    productType: "Jackets",
    gender: "girls",
    ageGroup: "2-4 Yrs",
    collection: "Trending",
    price: "1549",
    mrp: "2199",
    color: "Pink",
    images: [
      img("WhatsApp Image 2026-11-21 at 3.50.49 PM (10).jpeg"),
      img("WhatsApp Image 2026-11-21 at 3.50.49 PM (11).jpeg"),
    ],
    description:
      "Featherlight quilted jacket with soft fleece collar for chilly mornings.",
  },
];

const SIZES = ["XS", "S", "M", "L", "XL"];

export const PREVIEW_PRODUCTS: Product[] = SEEDS.map((seed) => {
  const colors = Array.from(new Set([seed.color, "Black", "Yellow"]));
  const variants = colors.flatMap((color) =>
    SIZES.map((size) => ({
      id: `${seed.id}-${color.toLowerCase()}-${size.toLowerCase()}`,
      title: `${color} / ${size}`,
      sku: `JLM-${seed.id.toUpperCase()}-${size}`,
      availableForSale: true,
      selectedOptions: [
        { name: "Color", value: color },
        { name: "Size", value: size },
      ],
      price: { amount: seed.price, currencyCode: "INR" },
      compareAtPrice: { amount: seed.mrp, currencyCode: "INR" },
      image: { url: seed.images[0]!, altText: seed.title },
    })),
  );

  return {
    id: seed.id,
    handle: seed.handle,
    title: seed.title,
    vendor: "Jellymin",
    productType: seed.productType,
    description: seed.description,
    descriptionHtml: `<p>${seed.description}</p>`,
    availableForSale: true,
    tags: [seed.gender, seed.collection, seed.ageGroup],
    featuredImage: { url: seed.images[0]!, altText: seed.title },
    priceRange: {
      minVariantPrice: { amount: seed.price, currencyCode: "INR" },
      maxVariantPrice: { amount: seed.price, currencyCode: "INR" },
    },
    compareAtPriceRange: {
      minVariantPrice: { amount: seed.mrp, currencyCode: "INR" },
      maxVariantPrice: { amount: seed.mrp, currencyCode: "INR" },
    },
    options: [
      { id: `${seed.id}-opt-color`, name: "Color", values: colors },
      { id: `${seed.id}-opt-size`, name: "Size", values: SIZES },
    ],
    images: {
      nodes: seed.images.map((url, idx) => ({
        id: `${seed.id}-img-${idx}`,
        url,
        altText: `${seed.title} view ${idx + 1}`,
      })),
    },
    variants: { nodes: variants },
    seo: { title: seed.title, description: seed.description },
  };
});

export function getPreviewProductByHandle(handle: string): Product | null {
  return PREVIEW_PRODUCTS.find((p) => p.handle === handle) ?? null;
}

export function getPreviewCollectionProducts(
  handle: string,
  sort = "best-selling",
): Product[] {
  const lower = handle.toLowerCase();
  let list =
    lower === "boys" || lower === "girls"
      ? PREVIEW_PRODUCTS.filter((p) =>
          p.tags.some((t) => t.toLowerCase() === lower),
        )
      : PREVIEW_PRODUCTS;

  if (sort === "price-asc") {
    list = [...list].sort(
      (a, b) =>
        Number.parseFloat(a.priceRange.minVariantPrice.amount) -
        Number.parseFloat(b.priceRange.minVariantPrice.amount),
    );
  } else if (sort === "price-desc") {
    list = [...list].sort(
      (a, b) =>
        Number.parseFloat(b.priceRange.minVariantPrice.amount) -
        Number.parseFloat(a.priceRange.minVariantPrice.amount),
    );
  }
  return list;
}

export function searchPreviewProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return PREVIEW_PRODUCTS;
  return PREVIEW_PRODUCTS.filter((p) =>
    `${p.title} ${p.productType} ${p.tags.join(" ")}`.toLowerCase().includes(q),
  );
}

export function getPreviewSuggestions(product: Product): Product[] {
  const genderTag = product.tags.find(
    (t) => t.toLowerCase() === "boys" || t.toLowerCase() === "girls",
  );
  return PREVIEW_PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (!genderTag || p.tags.some((t) => t === genderTag)),
  ).slice(0, 4);
}
