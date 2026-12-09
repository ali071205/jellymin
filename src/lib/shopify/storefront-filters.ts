import type {Product} from './types';

export const DISCOVERY_TABS = [
  'All',
  'New Arrivals',
  'Bestsellers',
  'Trending',
  'Everyday Essentials',
] as const;

export const AGE_GROUPS = [
  {id: '2-4 Yrs', label: '2–4 Years', subtitle: 'Toddlers'},
  {id: '5-7 Yrs', label: '5–7 Years', subtitle: 'Little Kids'},
  {id: '8-10 Yrs', label: '8–10 Years', subtitle: 'Juniors'},
  {id: '11-14 Yrs', label: '11–14 Years', subtitle: 'Pre-Teens'},
] as const;

export const CATEGORY_FILTERS = [
  'All',
  'T-Shirts',
  'Shirts',
  'Hoodies',
  'Jackets',
  'Bottomwear',
  'Footwear',
  'Accessories',
] as const;

export const GENDER_OPTIONS = [
  {id: 'boys', label: 'Boys'},
  {id: 'girls', label: 'Girls'},
] as const;

export type GenderOption = (typeof GENDER_OPTIONS)[number]['id'];
export type PriceSortOption = 'none' | 'low' | 'high';
export type DateSortOption = 'featured' | 'newest' | 'oldest';

export const PRICE_SORT_OPTIONS: ReadonlyArray<{
  value: Exclude<PriceSortOption, 'none'>;
  label: string;
}> = [
  {value: 'low', label: 'Price: Low to high'},
  {value: 'high', label: 'Price: High to low'},
];

export const DATE_SORT_OPTIONS: ReadonlyArray<{
  value: Exclude<DateSortOption, 'featured'>;
  label: string;
}> = [
  {value: 'newest', label: 'Newest'},
  {value: 'oldest', label: 'Oldest'},
];

export const PRICE_SORT_LABELS: Record<Exclude<PriceSortOption, 'none'>, string> = {
  low: 'Price: Low to high',
  high: 'Price: High to low',
};

export const DATE_SORT_LABELS: Record<Exclude<DateSortOption, 'featured'>, string> = {
  newest: 'Newest',
  oldest: 'Oldest',
};

export const GENDER_CATEGORY_GROUPS = {
  boys: {
    gender: 'boys' as const,
    heading: 'Boys Categories',
    href: '/collections/boys',
    linkLabel: 'View all Boys',
    items: [
      {
        title: 'Graphic Tees',
        subtitle: 'EVERYDAY PLAY',
        image: encodeURI('/images/WhatsApp Image 2026-11-21 at 3.50.49 PM.jpeg'),
        filter: 'T-Shirts',
      },
      {
        title: 'Casual Shirts',
        subtitle: 'SMART & COMFY',
        image: encodeURI('/images/WhatsApp Image 2026-11-21 at 3.55.34 PM.jpeg'),
        filter: 'Shirts',
      },
      {
        title: 'Bomber Jackets',
        subtitle: 'LAYER UP',
        image: encodeURI('/images/WhatsApp Image 2026-11-21 at 3.55.35 PM (1).jpeg'),
        filter: 'Jackets',
      },
      {
        title: 'Cargo & Joggers',
        subtitle: 'ACTIVE FIT',
        image: encodeURI('/images/WhatsApp Image 2026-11-21 at 3.50.49 PM (4).jpeg'),
        filter: 'Bottomwear',
      },
    ],
  },
  girls: {
    gender: 'girls' as const,
    heading: 'Girls Categories',
    href: '/collections/girls',
    linkLabel: 'View all Girls',
    items: [
      {
        title: 'Pastel Tees',
        subtitle: 'SOFT COTTON',
        image: encodeURI('/images/WhatsApp Image 2026-11-21 at 3.50.49 PM (6).jpeg'),
        filter: 'T-Shirts',
      },
      {
        title: 'Cozy Hoodies',
        subtitle: 'WARM & PLAYFUL',
        image: encodeURI('/images/WhatsApp Image 2026-11-21 at 3.55.35 PM.jpeg'),
        filter: 'Hoodies',
      },
      {
        title: 'Sneakers',
        subtitle: 'STEP IN STYLE',
        image: encodeURI('/images/WhatsApp Image 2026-11-21 at 3.55.35 PM (3).jpeg'),
        filter: 'Footwear',
      },
      {
        title: 'Caps & Extras',
        subtitle: 'SUNSHINE PICKS',
        image: encodeURI('/images/WhatsApp Image 2026-11-21 at 3.55.34 PM (2).jpeg'),
        filter: 'Accessories',
      },
    ],
  },
} as const;

export function filterAndSortProducts(
  products: Product[],
  options: {
    gender?: string;
    discovery?: string;
    category?: string;
    ageGroup?: string;
    priceSort?: PriceSortOption;
    dateSort?: DateSortOption;
  },
): Product[] {
  let result = products;

  if (options.gender && options.gender !== 'all') {
    const targetGender = options.gender.toLowerCase();
    result = result.filter((p) => p.tags.some((t) => t.toLowerCase() === targetGender));
  }

  if (options.discovery && options.discovery !== 'All') {
    const target = options.discovery.toLowerCase();
    result = result.filter((p) => p.tags.some((t) => t.toLowerCase() === target));
  }

  if (options.category && options.category !== 'All') {
    const target = options.category.toLowerCase();
    result = result.filter(
      (p) =>
        p.productType.toLowerCase() === target ||
        p.tags.some((t) => t.toLowerCase() === target),
    );
  }

  if (options.ageGroup && options.ageGroup !== 'All') {
    const target = options.ageGroup.toLowerCase();
    result = result.filter((p) => p.tags.some((t) => t.toLowerCase() === target));
  }

  if (options.dateSort === 'newest') {
    result = [...result].reverse();
  }

  if (options.priceSort === 'low') {
    result = [...result].sort(
      (a, b) =>
        Number.parseFloat(a.priceRange.minVariantPrice.amount) -
        Number.parseFloat(b.priceRange.minVariantPrice.amount),
    );
  } else if (options.priceSort === 'high') {
    result = [...result].sort(
      (a, b) =>
        Number.parseFloat(b.priceRange.minVariantPrice.amount) -
        Number.parseFloat(a.priceRange.minVariantPrice.amount),
    );
  }

  return result;
}
