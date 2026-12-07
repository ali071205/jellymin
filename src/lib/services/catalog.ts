import {getSelectedProductOptions, parseCollectionParams} from '@shopify/hydrogen';
import type {ProductFilter, SearchSortKeys} from '@shopify/hydrogen/storefront-api-types';
import {cacheLife, cacheTag} from 'next/cache';

import {
  COLLECTION_BY_HANDLE_QUERY,
  COLLECTIONS_QUERY,
  MENU_QUERY,
  PRODUCT_BY_HANDLE_QUERY,
  SEARCH_PRODUCTS_QUERY,
  SHOP_INFO_QUERY,
  type CollectionDetailData,
  type CollectionsPageData,
  type MenuData,
  type ProductDetailData,
  type SearchProductsData,
  type ShopInfoData,
} from '@/lib/queries/catalog';
import {getStaticStorefrontClient} from '@/lib/storefront-static';

const DEFAULT_PAGE_SIZE = 24;
const MAX_PAGE_SIZE = 50;

function clampPageSize(pageSize?: number): number {
  if (!pageSize || !Number.isFinite(pageSize)) return DEFAULT_PAGE_SIZE;
  return Math.max(1, Math.min(MAX_PAGE_SIZE, Math.floor(pageSize)));
}

function mapCollectionSortToSearchSort(
  sortKey: ReturnType<typeof parseCollectionParams>['sortKey'],
): SearchSortKeys | undefined {
  if (sortKey === 'PRICE') return 'PRICE';
  if (sortKey === 'RELEVANCE') return 'RELEVANCE';
  return undefined;
}

export async function getShopInfo(): Promise<ShopInfoData> {
  'use cache';
  cacheLife('hours');
  cacheTag('shop');

  const client = getStaticStorefrontClient();
  const {data, errors} = await client.graphql(SHOP_INFO_QUERY);
  if (errors || !data?.shop) {
    throw new Error('Failed to load Shopify shop metadata.');
  }
  return data.shop;
}

export async function getMenu(handle = 'main-menu'): Promise<MenuData> {
  'use cache';
  cacheLife('hours');
  cacheTag('menus', `menu:${handle}`);

  const client = getStaticStorefrontClient();
  const {data, errors} = await client.graphql(MENU_QUERY, {
    variables: {handle},
  });
  if (errors) {
    console.error(`Menu query errors (${handle}):`, errors);
  }
  return data?.menu ?? null;
}

export async function getCollections(options?: {
  first?: number;
  after?: string | null;
}): Promise<CollectionsPageData> {
  'use cache';
  cacheLife('minutes');
  cacheTag('collections');

  const client = getStaticStorefrontClient();
  const {data, errors} = await client.graphql(COLLECTIONS_QUERY, {
    variables: {
      first: clampPageSize(options?.first),
      after: options?.after ?? undefined,
    },
  });
  if (errors) {
    console.error('Collections query errors:', errors);
  }
  return (
    data?.collections ?? {
      pageInfo: {
        hasNextPage: false,
        hasPreviousPage: false,
        startCursor: null,
        endCursor: null,
      },
      nodes: [],
    }
  );
}

/**
 * Fetches a collection with URL-driven filters, sorting, and cursor-based pagination.
 * Uses short cache TTL for inventory-sensitive availability and pricing.
 */
export async function getCollectionByHandle(
  handle: string,
  searchString = '',
  pageSize = DEFAULT_PAGE_SIZE,
): Promise<CollectionDetailData> {
  'use cache';
  cacheLife('minutes');
  cacheTag('collections', `collection:${handle}`);

  const searchParams = new URLSearchParams(searchString);
  const {filters, sortKey, reverse} = parseCollectionParams(searchParams);
  const after = searchParams.get('after') ?? undefined;
  const before = searchParams.get('before') ?? undefined;
  const limit = clampPageSize(pageSize);

  const client = getStaticStorefrontClient();
  const {data, errors} = await client.graphql(COLLECTION_BY_HANDLE_QUERY, {
    variables: {
      handle,
      ...(before ? {last: limit, before} : {first: limit, after}),
      sortKey,
      reverse,
      filters: filters as unknown as ProductFilter[],
    },
  });

  if (errors) {
    console.error(`Collection query errors (${handle}):`, errors);
  }
  return data?.collection ?? null;
}

/**
 * Fetches full product details and resolves the selected or first available variant.
 */
export async function getProductByHandle(
  handle: string,
  searchString = '',
): Promise<ProductDetailData> {
  'use cache';
  cacheLife('minutes');
  cacheTag('products', `product:${handle}`);

  const selectedOptions = getSelectedProductOptions({
    searchParams: new URLSearchParams(searchString),
  });

  const client = getStaticStorefrontClient();
  const {data, errors} = await client.graphql(PRODUCT_BY_HANDLE_QUERY, {
    variables: {
      handle,
      selectedOptions,
    },
  });

  if (errors) {
    console.error(`Product query errors (${handle}):`, errors);
  }
  return data?.product ?? null;
}

/**
 * Runs cursor-paginated Shopify Search & Discovery product search with facet filters.
 */
export async function searchProducts(
  query: string,
  searchString = '',
  pageSize = DEFAULT_PAGE_SIZE,
): Promise<SearchProductsData> {
  'use cache';
  cacheLife('minutes');
  cacheTag('products', 'search');

  const trimmed = query.trim();
  if (!trimmed) {
    return {
      totalCount: 0,
      productFilters: [],
      pageInfo: {
        hasNextPage: false,
        hasPreviousPage: false,
        startCursor: null,
        endCursor: null,
      },
      nodes: [],
    };
  }

  const searchParams = new URLSearchParams(searchString);
  const {filters, sortKey, reverse} = parseCollectionParams(searchParams);
  const after = searchParams.get('after') ?? undefined;
  const before = searchParams.get('before') ?? undefined;
  const limit = clampPageSize(pageSize);

  const client = getStaticStorefrontClient();
  const {data, errors} = await client.graphql(SEARCH_PRODUCTS_QUERY, {
    variables: {
      query: trimmed,
      ...(before ? {last: limit, before} : {first: limit, after}),
      sortKey: mapCollectionSortToSearchSort(sortKey),
      reverse,
      productFilters: filters as unknown as ProductFilter[],
    },
  });

  if (errors) {
    console.error(`Search query errors (${trimmed}):`, errors);
  }

  return (
    data?.search ?? {
      totalCount: 0,
      productFilters: [],
      pageInfo: {
        hasNextPage: false,
        hasPreviousPage: false,
        startCursor: null,
        endCursor: null,
      },
      nodes: [],
    }
  );
}
