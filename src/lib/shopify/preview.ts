import type { Product } from "./types";

const img = (filename: string) => encodeURI(`/images/${filename}`);

export const PREVIEW_PRODUCTS: Product[] = [
  {
    id: "preview-1",
    handle: "star-graphic-cotton-tee",
    title: "Star Graphic Cotton Tee",
    vendor: "Jellymin",
    productType: "T-Shirts",
    description: "Soft breathable cotton graphic tee for everyday play.",
    descriptionHtml:
      "<p>Soft breathable 100% combed cotton tee designed for all-day comfort and playground movement.</p>",
    availableForSale: true,
    tags: ["boys", "New Arrivals", "Bestsellers", "5-7 Yrs"],
    featuredImage: {
      url: img("WhatsApp Image 2026-11-21 at 3.50.49 PM.jpeg"),
      altText: "Star Graphic Cotton Tee",
    },
    priceRange: {
      minVariantPrice: { amount: "599", currencyCode: "INR" },
      maxVariantPrice: { amount: "599", currencyCode: "INR" },
    },
    compareAtPriceRange: {
      minVariantPrice: { amount: "899", currencyCode: "INR" },
      maxVariantPrice: { amount: "899", currencyCode: "INR" },
    },
    options: [
      { id: "opt-color-1", name: "Color", values: ["Black", "Yellow", "Blue"] },
      { id: "opt-size-1", name: "Size", values: ["XS", "S", "M", "L", "XL"] },
    ],
    images: {
      nodes: [
        {
          url: img("WhatsApp Image 2026-11-21 at 3.50.49 PM.jpeg"),
          altText: "Star Graphic Cotton Tee front",
        },
        {
          url: img("WhatsApp Image 2026-11-21 at 3.50.49 PM (1).jpeg"),
          altText: "Star Graphic Cotton Tee detail",
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: "preview-var-1",
          title: "Black / M",
          sku: "JLM-PREVIEW-01",
          availableForSale: true,
          selectedOptions: [
            { name: "Color", value: "Black" },
            { name: "Size", value: "M" },
          ],
          price: { amount: "599", currencyCode: "INR" },
          compareAtPrice: { amount: "899", currencyCode: "INR" },
          image: null,
        },
      ],
    },
    seo: { title: "Star Graphic Cotton Tee", description: null },
  },
  {
    id: "preview-2",
    handle: "sunny-hoodie-pullover",
    title: "Sunny Hoodie Pullover",
    vendor: "Jellymin",
    productType: "Hoodies",
    description: "Cozy fleece pullover hoodie for breezy evenings.",
    descriptionHtml:
      "<p>Brushed cotton-fleece hoodie with ribbed cuffs and roomy kangaroo pocket.</p>",
    availableForSale: true,
    tags: ["girls", "Trending", "8-10 Yrs"],
    featuredImage: {
      url: img("WhatsApp Image 2026-11-21 at 3.55.35 PM.jpeg"),
      altText: "Sunny Hoodie Pullover",
    },
    priceRange: {
      minVariantPrice: { amount: "1199", currencyCode: "INR" },
      maxVariantPrice: { amount: "1199", currencyCode: "INR" },
    },
    compareAtPriceRange: {
      minVariantPrice: { amount: "1599", currencyCode: "INR" },
      maxVariantPrice: { amount: "1599", currencyCode: "INR" },
    },
    options: [
      { id: "opt-color-2", name: "Color", values: ["Yellow", "Pink"] },
      { id: "opt-size-2", name: "Size", values: ["XS", "S", "M", "L"] },
    ],
    images: {
      nodes: [
        {
          url: img("WhatsApp Image 2026-11-21 at 3.55.35 PM.jpeg"),
          altText: "Sunny Hoodie Pullover",
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: "preview-var-2",
          title: "Yellow / M",
          sku: "JLM-PREVIEW-02",
          availableForSale: true,
          selectedOptions: [
            { name: "Color", value: "Yellow" },
            { name: "Size", value: "M" },
          ],
          price: { amount: "1199", currencyCode: "INR" },
          compareAtPrice: { amount: "1599", currencyCode: "INR" },
          image: null,
        },
      ],
    },
    seo: { title: "Sunny Hoodie Pullover", description: null },
  },
  {
    id: "preview-3",
    handle: "everyday-casual-shirt",
    title: "Everyday Casual Shirt",
    vendor: "Jellymin",
    productType: "Shirts",
    description: "Lightweight woven shirt for outings and family days.",
    descriptionHtml:
      "<p>Easy-button woven cotton shirt that stays crisp and comfortable all day.</p>",
    availableForSale: true,
    tags: ["boys", "Everyday Essentials", "5-7 Yrs"],
    featuredImage: {
      url: img("WhatsApp Image 2026-11-21 at 3.55.34 PM.jpeg"),
      altText: "Everyday Casual Shirt",
    },
    priceRange: {
      minVariantPrice: { amount: "899", currencyCode: "INR" },
      maxVariantPrice: { amount: "899", currencyCode: "INR" },
    },
    compareAtPriceRange: {
      minVariantPrice: { amount: "1299", currencyCode: "INR" },
      maxVariantPrice: { amount: "1299", currencyCode: "INR" },
    },
    options: [
      { id: "opt-color-3", name: "Color", values: ["White", "Blue"] },
      { id: "opt-size-3", name: "Size", values: ["S", "M", "L"] },
    ],
    images: {
      nodes: [
        {
          url: img("WhatsApp Image 2026-11-21 at 3.55.34 PM.jpeg"),
          altText: "Everyday Casual Shirt",
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: "preview-var-3",
          title: "White / M",
          sku: "JLM-PREVIEW-03",
          availableForSale: true,
          selectedOptions: [
            { name: "Color", value: "White" },
            { name: "Size", value: "M" },
          ],
          price: { amount: "899", currencyCode: "INR" },
          compareAtPrice: { amount: "1299", currencyCode: "INR" },
          image: null,
        },
      ],
    },
    seo: { title: "Everyday Casual Shirt", description: null },
  },
  {
    id: "preview-4",
    handle: "playground-runner-sneakers",
    title: "Playground Runner Sneakers",
    vendor: "Jellymin",
    productType: "Footwear",
    description: "Cushioned everyday sneakers built for nonstop play.",
    descriptionHtml:
      "<p>Lightweight non-slip sole with breathable mesh upper for active kids.</p>",
    availableForSale: true,
    tags: ["girls", "Bestsellers", "2-4 Yrs"],
    featuredImage: {
      url: img("WhatsApp Image 2026-11-21 at 3.55.35 PM (3).jpeg"),
      altText: "Playground Runner Sneakers",
    },
    priceRange: {
      minVariantPrice: { amount: "1499", currencyCode: "INR" },
      maxVariantPrice: { amount: "1499", currencyCode: "INR" },
    },
    compareAtPriceRange: {
      minVariantPrice: { amount: "1999", currencyCode: "INR" },
      maxVariantPrice: { amount: "1999", currencyCode: "INR" },
    },
    options: [
      { id: "opt-color-4", name: "Color", values: ["Black", "White"] },
      { id: "opt-size-4", name: "Size", values: ["XS", "S", "M", "L"] },
    ],
    images: {
      nodes: [
        {
          url: img("WhatsApp Image 2026-11-21 at 3.55.35 PM (3).jpeg"),
          altText: "Playground Runner Sneakers",
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: "preview-var-4",
          title: "Black / M",
          sku: "JLM-PREVIEW-04",
          availableForSale: true,
          selectedOptions: [
            { name: "Color", value: "Black" },
            { name: "Size", value: "M" },
          ],
          price: { amount: "1499", currencyCode: "INR" },
          compareAtPrice: { amount: "1999", currencyCode: "INR" },
          image: null,
        },
      ],
    },
    seo: { title: "Playground Runner Sneakers", description: null },
  },
];

export function getPreviewProductByHandle(handle: string): Product | null {
  return PREVIEW_PRODUCTS.find((p) => p.handle === handle) ?? null;
}
