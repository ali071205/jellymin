import type {CollectionWithProducts, Product} from './types';

const img = (filename: string) => encodeURI(`/images/${filename}`);

/**
 * TEMPORARY MOCK / PREVIEW PRODUCTS
 * Used only when `USE_MOCK_PRODUCTS=true` and the connected Shopify store has 0 products.
 * Replace by syncing real catalog products into Shopify (via VasyERP or Shopify Admin).
 */
export const PREVIEW_PRODUCTS: Product[] = [
  {
    id: 'preview-1',
    handle: 'star-graphic-cotton-tee',
    title: 'Star Graphic Cotton Tee',
    vendor: 'Jellymins',
    productType: 'T-Shirts',
    description: 'Soft breathable cotton graphic tee for everyday play.',
    descriptionHtml:
      '<p>Soft breathable 100% combed cotton tee designed for all-day comfort and playground movement.</p>',
    availableForSale: true,
    tags: ['boys', 'New Arrivals', 'Bestsellers', '5-7 Yrs'],
    featuredImage: {
      url: img('WhatsApp Image 2026-11-21 at 3.50.49 PM.jpeg'),
      altText: 'Star Graphic Cotton Tee',
    },
    priceRange: {
      minVariantPrice: {amount: '599', currencyCode: 'INR'},
      maxVariantPrice: {amount: '599', currencyCode: 'INR'},
    },
    compareAtPriceRange: {
      minVariantPrice: {amount: '899', currencyCode: 'INR'},
      maxVariantPrice: {amount: '899', currencyCode: 'INR'},
    },
    options: [
      {id: 'opt-color-1', name: 'Color', values: ['Black', 'Yellow', 'Blue']},
      {id: 'opt-size-1', name: 'Size', values: ['XS', 'S', 'M', 'L', 'XL']},
    ],
    images: {
      nodes: [
        {
          url: img('WhatsApp Image 2026-11-21 at 3.50.49 PM.jpeg'),
          altText: 'Star Graphic Cotton Tee front',
        },
        {
          url: img('WhatsApp Image 2026-11-21 at 3.50.49 PM (1).jpeg'),
          altText: 'Star Graphic Cotton Tee detail',
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: 'preview-var-1',
          title: 'Black / M',
          sku: 'JLM-MOCK-01',
          availableForSale: true,
          selectedOptions: [
            {name: 'Color', value: 'Black'},
            {name: 'Size', value: 'M'},
          ],
          price: {amount: '599', currencyCode: 'INR'},
          compareAtPrice: {amount: '899', currencyCode: 'INR'},
          image: null,
        },
      ],
    },
    seo: {title: 'Star Graphic Cotton Tee', description: null},
  },
  {
    id: 'preview-2',
    handle: 'sunny-hoodie-pullover',
    title: 'Sunny Hoodie Pullover',
    vendor: 'Jellymins',
    productType: 'Hoodies',
    description: 'Cozy fleece pullover hoodie for breezy evenings.',
    descriptionHtml:
      '<p>Brushed cotton-fleece hoodie with ribbed cuffs and roomy kangaroo pocket.</p>',
    availableForSale: true,
    tags: ['girls', 'Trending', '8-10 Yrs'],
    featuredImage: {
      url: img('WhatsApp Image 2026-11-21 at 3.55.35 PM.jpeg'),
      altText: 'Sunny Hoodie Pullover',
    },
    priceRange: {
      minVariantPrice: {amount: '1199', currencyCode: 'INR'},
      maxVariantPrice: {amount: '1199', currencyCode: 'INR'},
    },
    compareAtPriceRange: {
      minVariantPrice: {amount: '1599', currencyCode: 'INR'},
      maxVariantPrice: {amount: '1599', currencyCode: 'INR'},
    },
    options: [
      {id: 'opt-color-2', name: 'Color', values: ['Yellow', 'White']},
      {id: 'opt-size-2', name: 'Size', values: ['S', 'M', 'L', 'XL']},
    ],
    images: {
      nodes: [
        {
          url: img('WhatsApp Image 2026-11-21 at 3.55.35 PM.jpeg'),
          altText: 'Sunny Hoodie Pullover front',
        },
        {
          url: img('WhatsApp Image 2026-11-21 at 3.55.35 PM (2).jpeg'),
          altText: 'Sunny Hoodie Pullover back',
        },
        {
          url: img('WhatsApp Image 2026-11-21 at 3.55.35 PM (4).jpeg'),
          altText: 'Sunny Hoodie Pullover detail',
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: 'preview-var-2',
          title: 'Yellow / M',
          sku: 'JLM-MOCK-02',
          availableForSale: true,
          selectedOptions: [
            {name: 'Color', value: 'Yellow'},
            {name: 'Size', value: 'M'},
          ],
          price: {amount: '1199', currencyCode: 'INR'},
          compareAtPrice: {amount: '1599', currencyCode: 'INR'},
          image: null,
        },
      ],
    },
    seo: {title: 'Sunny Hoodie Pullover', description: null},
  },
  {
    id: 'preview-3',
    handle: 'skyline-casual-denim-shirt',
    title: 'Skyline Casual Shirt',
    vendor: 'Jellymins',
    productType: 'Shirts',
    description: 'Lightweight woven casual shirt for weekend outings.',
    descriptionHtml:
      '<p>Soft breathable woven cotton shirt with easy-button placket for kids.</p>',
    availableForSale: true,
    tags: ['boys', 'Everyday Essentials', '8-10 Yrs'],
    featuredImage: {
      url: img('WhatsApp Image 2026-11-21 at 3.55.34 PM.jpeg'),
      altText: 'Skyline Casual Shirt',
    },
    priceRange: {
      minVariantPrice: {amount: '899', currencyCode: 'INR'},
      maxVariantPrice: {amount: '899', currencyCode: 'INR'},
    },
    compareAtPriceRange: {
      minVariantPrice: {amount: '1199', currencyCode: 'INR'},
      maxVariantPrice: {amount: '1199', currencyCode: 'INR'},
    },
    options: [
      {id: 'opt-color-3', name: 'Color', values: ['Blue', 'White']},
      {id: 'opt-size-3', name: 'Size', values: ['S', 'M', 'L']},
    ],
    images: {
      nodes: [
        {
          url: img('WhatsApp Image 2026-11-21 at 3.55.34 PM.jpeg'),
          altText: 'Skyline Casual Shirt front',
        },
        {
          url: img('WhatsApp Image 2026-11-21 at 3.55.34 PM (1).jpeg'),
          altText: 'Skyline Casual Shirt side',
        },
        {
          url: img('WhatsApp Image 2026-11-21 at 3.55.34 PM (3).jpeg'),
          altText: 'Skyline Casual Shirt detail',
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: 'preview-var-3',
          title: 'Blue / M',
          sku: 'JLM-MOCK-03',
          availableForSale: true,
          selectedOptions: [
            {name: 'Color', value: 'Blue'},
            {name: 'Size', value: 'M'},
          ],
          price: {amount: '899', currencyCode: 'INR'},
          compareAtPrice: {amount: '1199', currencyCode: 'INR'},
          image: null,
        },
      ],
    },
    seo: {title: 'Skyline Casual Shirt', description: null},
  },
  {
    id: 'preview-4',
    handle: 'playground-runner-sneakers',
    title: 'Playground Runner Sneakers',
    vendor: 'Jellymins',
    productType: 'Footwear',
    description: 'Cushioned everyday sneakers built for nonstop play.',
    descriptionHtml:
      '<p>Lightweight non-slip sole with breathable mesh upper for active kids.</p>',
    availableForSale: true,
    tags: ['girls', 'Bestsellers', '2-4 Yrs'],
    featuredImage: {
      url: img('WhatsApp Image 2026-11-21 at 3.55.35 PM (3).jpeg'),
      altText: 'Playground Runner Sneakers',
    },
    priceRange: {
      minVariantPrice: {amount: '1499', currencyCode: 'INR'},
      maxVariantPrice: {amount: '1499', currencyCode: 'INR'},
    },
    compareAtPriceRange: {
      minVariantPrice: {amount: '1999', currencyCode: 'INR'},
      maxVariantPrice: {amount: '1999', currencyCode: 'INR'},
    },
    options: [
      {id: 'opt-color-4', name: 'Color', values: ['Black', 'White']},
      {id: 'opt-size-4', name: 'Size', values: ['XS', 'S', 'M', 'L']},
    ],
    images: {
      nodes: [
        {
          url: img('WhatsApp Image 2026-11-21 at 3.55.35 PM (3).jpeg'),
          altText: 'Playground Runner Sneakers front',
        },
        {
          url: img('WhatsApp Image 2026-11-21 at 3.55.35 PM (5).jpeg'),
          altText: 'Playground Runner Sneakers side',
        },
        {
          url: img('WhatsApp Image 2026-11-21 at 3.55.35 PM (6).jpeg'),
          altText: 'Playground Runner Sneakers sole',
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: 'preview-var-4',
          title: 'Black / M',
          sku: 'JLM-MOCK-04',
          availableForSale: true,
          selectedOptions: [
            {name: 'Color', value: 'Black'},
            {name: 'Size', value: 'M'},
          ],
          price: {amount: '1499', currencyCode: 'INR'},
          compareAtPrice: {amount: '1999', currencyCode: 'INR'},
          image: null,
        },
      ],
    },
    seo: {title: 'Playground Runner Sneakers', description: null},
  },
  {
    id: 'preview-5',
    handle: 'cloud-soft-bomber-jacket',
    title: 'Cloud Soft Bomber Jacket',
    vendor: 'Jellymins',
    productType: 'Jackets',
    description: 'Lightweight zip-up bomber jacket for cool mornings.',
    descriptionHtml:
      '<p>Soft quilted cotton-blend bomber with smooth zipper and ribbed hem.</p>',
    availableForSale: true,
    tags: ['boys', 'New Arrivals', '11-14 Yrs'],
    featuredImage: {
      url: img('WhatsApp Image 2026-11-21 at 3.55.35 PM (1).jpeg'),
      altText: 'Cloud Soft Bomber Jacket',
    },
    priceRange: {
      minVariantPrice: {amount: '1699', currencyCode: 'INR'},
      maxVariantPrice: {amount: '1699', currencyCode: 'INR'},
    },
    compareAtPriceRange: {
      minVariantPrice: {amount: '2199', currencyCode: 'INR'},
      maxVariantPrice: {amount: '2199', currencyCode: 'INR'},
    },
    options: [
      {id: 'opt-color-5', name: 'Color', values: ['Navy', 'Olive']},
      {id: 'opt-size-5', name: 'Size', values: ['M', 'L', 'XL']},
    ],
    images: {
      nodes: [
        {
          url: img('WhatsApp Image 2026-11-21 at 3.55.35 PM (1).jpeg'),
          altText: 'Cloud Soft Bomber Jacket front',
        },
        {
          url: img('WhatsApp Image 2026-11-21 at 3.50.49 PM (2).jpeg'),
          altText: 'Cloud Soft Bomber Jacket detail',
        },
        {
          url: img('WhatsApp Image 2026-11-21 at 3.50.49 PM (3).jpeg'),
          altText: 'Cloud Soft Bomber Jacket styled',
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: 'preview-var-5',
          title: 'Navy / L',
          sku: 'JLM-MOCK-05',
          availableForSale: true,
          selectedOptions: [
            {name: 'Color', value: 'Navy'},
            {name: 'Size', value: 'L'},
          ],
          price: {amount: '1699', currencyCode: 'INR'},
          compareAtPrice: {amount: '2199', currencyCode: 'INR'},
          image: null,
        },
      ],
    },
    seo: {title: 'Cloud Soft Bomber Jacket', description: null},
  },
  {
    id: 'preview-6',
    handle: 'comfy-stretch-cargo-joggers',
    title: 'Comfy Stretch Cargo Joggers',
    vendor: 'Jellymins',
    productType: 'Bottomwear',
    description: 'Relaxed-fit cotton cargo joggers with elastic waistband.',
    descriptionHtml:
      '<p>Durable stretch-twill joggers with roomy pockets and soft drawstring waist.</p>',
    availableForSale: true,
    tags: ['boys', 'Everyday Essentials', '5-7 Yrs'],
    featuredImage: {
      url: img('WhatsApp Image 2026-11-21 at 3.50.49 PM (4).jpeg'),
      altText: 'Comfy Stretch Cargo Joggers',
    },
    priceRange: {
      minVariantPrice: {amount: '949', currencyCode: 'INR'},
      maxVariantPrice: {amount: '949', currencyCode: 'INR'},
    },
    compareAtPriceRange: {
      minVariantPrice: {amount: '1299', currencyCode: 'INR'},
      maxVariantPrice: {amount: '1299', currencyCode: 'INR'},
    },
    options: [
      {id: 'opt-color-6', name: 'Color', values: ['Khaki', 'Black']},
      {id: 'opt-size-6', name: 'Size', values: ['XS', 'S', 'M', 'L']},
    ],
    images: {
      nodes: [
        {
          url: img('WhatsApp Image 2026-11-21 at 3.50.49 PM (4).jpeg'),
          altText: 'Comfy Stretch Cargo Joggers front',
        },
        {
          url: img('WhatsApp Image 2026-11-21 at 3.50.49 PM (5).jpeg'),
          altText: 'Comfy Stretch Cargo Joggers pocket detail',
        },
        {
          url: img('WhatsApp Image 2026-11-21 at 3.50.49 PM (7).jpeg'),
          altText: 'Comfy Stretch Cargo Joggers fit',
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: 'preview-var-6',
          title: 'Khaki / S',
          sku: 'JLM-MOCK-06',
          availableForSale: true,
          selectedOptions: [
            {name: 'Color', value: 'Khaki'},
            {name: 'Size', value: 'S'},
          ],
          price: {amount: '949', currencyCode: 'INR'},
          compareAtPrice: {amount: '1299', currencyCode: 'INR'},
          image: null,
        },
      ],
    },
    seo: {title: 'Comfy Stretch Cargo Joggers', description: null},
  },
  {
    id: 'preview-7',
    handle: 'pastel-daisy-cotton-tee',
    title: 'Pastel Daisy Cotton Tee',
    vendor: 'Jellymins',
    productType: 'T-Shirts',
    description: 'Cheerful floral print tee crafted from soft organic cotton.',
    descriptionHtml:
      '<p>Gentle on skin with tagless neckline and vibrant fade-resistant print.</p>',
    availableForSale: true,
    tags: ['girls', 'New Arrivals', '2-4 Yrs'],
    featuredImage: {
      url: img('WhatsApp Image 2026-11-21 at 3.50.49 PM (6).jpeg'),
      altText: 'Pastel Daisy Cotton Tee',
    },
    priceRange: {
      minVariantPrice: {amount: '549', currencyCode: 'INR'},
      maxVariantPrice: {amount: '549', currencyCode: 'INR'},
    },
    compareAtPriceRange: {
      minVariantPrice: {amount: '799', currencyCode: 'INR'},
      maxVariantPrice: {amount: '799', currencyCode: 'INR'},
    },
    options: [
      {id: 'opt-color-7', name: 'Color', values: ['Yellow', 'Pink']},
      {id: 'opt-size-7', name: 'Size', values: ['XS', 'S', 'M']},
    ],
    images: {
      nodes: [
        {
          url: img('WhatsApp Image 2026-11-21 at 3.50.49 PM (6).jpeg'),
          altText: 'Pastel Daisy Cotton Tee front',
        },
        {
          url: img('WhatsApp Image 2026-11-21 at 3.50.49 PM (8).jpeg'),
          altText: 'Pastel Daisy Cotton Tee detail',
        },
        {
          url: img('WhatsApp Image 2026-11-21 at 3.50.49 PM (9).jpeg'),
          altText: 'Pastel Daisy Cotton Tee back',
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: 'preview-var-7',
          title: 'Yellow / XS',
          sku: 'JLM-MOCK-07',
          availableForSale: true,
          selectedOptions: [
            {name: 'Color', value: 'Yellow'},
            {name: 'Size', value: 'XS'},
          ],
          price: {amount: '549', currencyCode: 'INR'},
          compareAtPrice: {amount: '799', currencyCode: 'INR'},
          image: null,
        },
      ],
    },
    seo: {title: 'Pastel Daisy Cotton Tee', description: null},
  },
  {
    id: 'preview-8',
    handle: 'sunshine-baseball-cap',
    title: 'Sunshine Kids Cap',
    vendor: 'Jellymins',
    productType: 'Accessories',
    description: 'Adjustable cotton sun cap for outdoor adventures.',
    descriptionHtml:
      '<p>Breathable cotton twill cap with soft sweatband and adjustable strap.</p>',
    availableForSale: true,
    tags: ['boys', 'girls', 'Trending', '5-7 Yrs', '11-14 Yrs'],
    featuredImage: {
      url: img('WhatsApp Image 2026-11-21 at 3.55.34 PM (2).jpeg'),
      altText: 'Sunshine Kids Cap',
    },
    priceRange: {
      minVariantPrice: {amount: '399', currencyCode: 'INR'},
      maxVariantPrice: {amount: '399', currencyCode: 'INR'},
    },
    compareAtPriceRange: {
      minVariantPrice: {amount: '599', currencyCode: 'INR'},
      maxVariantPrice: {amount: '599', currencyCode: 'INR'},
    },
    options: [
      {id: 'opt-color-8', name: 'Color', values: ['Yellow', 'Black']},
      {id: 'opt-size-8', name: 'Size', values: ['One Size']},
    ],
    images: {
      nodes: [
        {
          url: img('WhatsApp Image 2026-11-21 at 3.55.34 PM (2).jpeg'),
          altText: 'Sunshine Kids Cap front',
        },
        {
          url: img('WhatsApp Image 2026-11-21 at 3.55.34 PM (4).jpeg'),
          altText: 'Sunshine Kids Cap side',
        },
        {
          url: img('WhatsApp Image 2026-11-21 at 3.50.49 PM (10).jpeg'),
          altText: 'Sunshine Kids Cap detail',
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: 'preview-var-8',
          title: 'Yellow / One Size',
          sku: 'JLM-MOCK-08',
          availableForSale: true,
          selectedOptions: [
            {name: 'Color', value: 'Yellow'},
            {name: 'Size', value: 'One Size'},
          ],
          price: {amount: '399', currencyCode: 'INR'},
          compareAtPrice: {amount: '599', currencyCode: 'INR'},
          image: null,
        },
      ],
    },
    seo: {title: 'Sunshine Kids Cap', description: null},
  },
];

export function isMockFallbackEnabled(): boolean {
  return process.env.USE_MOCK_PRODUCTS === 'true';
}

export function getPreviewProductByHandle(handle: string): Product | null {
  return PREVIEW_PRODUCTS.find((p) => p.handle === handle) ?? null;
}

export function searchPreviewProducts(query?: string): Product[] {
  const q = query?.trim().toLowerCase();
  if (!q) return PREVIEW_PRODUCTS;
  return PREVIEW_PRODUCTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.productType.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)),
  );
}

export function getPreviewCollectionByHandle(handle: string): CollectionWithProducts {
  const normalized = handle.toLowerCase();
  const matching = PREVIEW_PRODUCTS.filter(
    (p) =>
      normalized === 'frontpage' ||
      normalized === 'all' ||
      p.tags.some((t) => t.toLowerCase() === normalized) ||
      p.productType.toLowerCase() === normalized,
  );
  const title = handle.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return {
    id: `preview-collection-${handle}`,
    handle,
    title,
    description: `Mock preview collection for ${title}.`,
    image: null,
    products: {
      nodes: matching.length > 0 ? matching : PREVIEW_PRODUCTS,
      filters: [],
      pageInfo: {
        hasNextPage: false,
        hasPreviousPage: false,
        startCursor: null,
        endCursor: null,
      },
    },
  };
}
