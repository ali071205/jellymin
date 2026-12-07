export interface MoneyV2 {
  amount: string;
  currencyCode: string;
}

export interface ShopifyImage {
  id?: string | null;
  url: string;
  altText: string | null;
  width?: number | null;
  height?: number | null;
}

export interface SelectedOption {
  name: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  title: string;
  sku: string | null;
  availableForSale: boolean;
  quantityAvailable?: number | null;
  selectedOptions: SelectedOption[];
  price: MoneyV2;
  compareAtPrice: MoneyV2 | null;
  image: ShopifyImage | null;
}

export interface ProductOption {
  id: string;
  name: string;
  values: string[];
}

export interface ProductSEO {
  title: string | null;
  description: string | null;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  vendor: string;
  productType: string;
  description: string;
  descriptionHtml: string;
  availableForSale: boolean;
  tags: string[];
  featuredImage: ShopifyImage | null;
  priceRange: {
    minVariantPrice: MoneyV2;
    maxVariantPrice: MoneyV2;
  };
  compareAtPriceRange: {
    minVariantPrice: MoneyV2;
    maxVariantPrice: MoneyV2;
  };
  options: ProductOption[];
  images: {
    nodes: ShopifyImage[];
  };
  variants: {
    nodes: ProductVariant[];
  };
  seo: ProductSEO;
}

export interface PageInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor: string | null;
  endCursor: string | null;
}

export interface Collection {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: ShopifyImage | null;
}

export interface CollectionWithProducts extends Collection {
  products: {
    nodes: Product[];
    pageInfo: PageInfo;
    filters: ProductFilter[];
  };
}

export interface ProductFilterValue {
  id: string;
  label: string;
  count: number;
  input: string;
}

export interface ProductFilter {
  id: string;
  label: string;
  type: string;
  values: ProductFilterValue[];
}

export type ProductSortKey =
  | "RELEVANCE"
  | "BEST_SELLING"
  | "CREATED_AT"
  | "PRICE"
  | "TITLE";

export type CollectionSortKey =
  | "MANUAL"
  | "BEST_SELLING"
  | "CREATED"
  | "PRICE"
  | "TITLE"
  | "COLLECTION_DEFAULT";
