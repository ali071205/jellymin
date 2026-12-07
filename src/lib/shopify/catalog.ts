import {cacheLife, cacheTag} from 'next/cache';

import {shopifyFetch} from './client';
import {isShopifyConfigured} from './config';
import {
  getPreviewCollectionByHandle,
  getPreviewProductByHandle,
  isMockFallbackEnabled,
  searchPreviewProducts,
} from './preview';
import {
  GET_COLLECTIONS_QUERY,
  GET_COLLECTION_PRODUCTS_QUERY,
  GET_PRODUCTS_QUERY,
  GET_PRODUCT_BY_HANDLE_QUERY,
} from './queries';
import type {
  Collection,
  CollectionSortKey,
  CollectionWithProducts,
  PageInfo,
  Product,
  ProductSortKey,
} from './types';

const EMPTY_PAGE_INFO: PageInfo = {
  hasNextPage: false,
  hasPreviousPage: false,
  startCursor: null,
  endCursor: null,
};

export async function getCollections(first = 12): Promise<Collection[]> {
  'use cache';
  cacheLife('minutes');
  cacheTag('collections');

  if (!isShopifyConfigured()) return [];
  const data = await shopifyFetch<
    {collections: {nodes: Collection[]}},
    {first: number}
  >({
    query: GET_COLLECTIONS_QUERY,
    variables: {first},
  });
  return data.collections.nodes;
}

export async function getProducts(
  params: {
    first?: number;
    after?: string | null;
    query?: string;
    sortKey?: ProductSortKey;
    reverse?: boolean;
  } = {},
): Promise<{nodes: Product[]; pageInfo: PageInfo}> {
  'use cache';
  cacheLife('minutes');
  cacheTag('products');

  if (!isShopifyConfigured()) {
    if (isMockFallbackEnabled() && !params.after) {
      return {nodes: searchPreviewProducts(params.query), pageInfo: EMPTY_PAGE_INFO};
    }
    return {nodes: [], pageInfo: EMPTY_PAGE_INFO};
  }

  const {
    first = 24,
    after = null,
    query,
    sortKey = 'BEST_SELLING',
    reverse = false,
  } = params;

  const data = await shopifyFetch<
    {products: {nodes: Product[]; pageInfo: PageInfo}},
    {
      first: number;
      after: string | null;
      query?: string;
      sortKey: ProductSortKey;
      reverse: boolean;
    }
  >({
    query: GET_PRODUCTS_QUERY,
    variables: {first, after, query, sortKey, reverse},
  });

  if (data.products.nodes.length === 0 && !after && isMockFallbackEnabled()) {
    return {nodes: searchPreviewProducts(query), pageInfo: EMPTY_PAGE_INFO};
  }

  return data.products;
}

export async function getCollectionByHandle(params: {
  handle: string;
  first?: number;
  after?: string | null;
  sortKey?: CollectionSortKey;
  reverse?: boolean;
  filters?: Array<Record<string, unknown>>;
}): Promise<CollectionWithProducts | null> {
  'use cache';
  cacheLife('minutes');
  cacheTag('collections', `collection:${params.handle}`);

  if (!isShopifyConfigured()) {
    return isMockFallbackEnabled() ? getPreviewCollectionByHandle(params.handle) : null;
  }

  const {
    handle,
    first = 24,
    after = null,
    sortKey = 'BEST_SELLING',
    reverse = false,
    filters,
  } = params;

  const data = await shopifyFetch<
    {collection: CollectionWithProducts | null},
    {
      handle: string;
      first: number;
      after: string | null;
      sortKey: CollectionSortKey;
      reverse: boolean;
      filters?: Array<Record<string, unknown>>;
    }
  >({
    query: GET_COLLECTION_PRODUCTS_QUERY,
    variables: {handle, first, after, sortKey, reverse, filters},
  });

  if (!data.collection && isMockFallbackEnabled()) {
    return getPreviewCollectionByHandle(handle);
  }

  if (
    data.collection &&
    data.collection.products.nodes.length === 0 &&
    !after &&
    isMockFallbackEnabled()
  ) {
    return {
      ...data.collection,
      products: getPreviewCollectionByHandle(handle).products,
    };
  }

  return data.collection;
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  'use cache';
  cacheLife('minutes');
  cacheTag('products', `product:${handle}`);

  if (!isShopifyConfigured()) {
    return isMockFallbackEnabled() ? getPreviewProductByHandle(handle) : null;
  }

  const data = await shopifyFetch<{product: Product | null}, {handle: string}>({
    query: GET_PRODUCT_BY_HANDLE_QUERY,
    variables: {handle},
  });

  if (!data.product && isMockFallbackEnabled()) {
    return getPreviewProductByHandle(handle);
  }

  return data.product;
}
