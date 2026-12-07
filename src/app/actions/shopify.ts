"use server";

import {
  getCollectionByHandle,
  getProducts,
} from "@/lib/shopify/catalog";
import type {
  CollectionSortKey,
  PageInfo,
  Product,
  ProductSortKey,
} from "@/lib/shopify/types";

export async function fetchMoreProductsAction(params: {
  after: string | null;
  query?: string;
  sortKey?: ProductSortKey;
  reverse?: boolean;
}): Promise<{ nodes: Product[]; pageInfo: PageInfo }> {
  return getProducts({
    first: 24,
    after: params.after,
    query: params.query,
    sortKey: params.sortKey ?? "BEST_SELLING",
    reverse: params.reverse ?? false,
  });
}

export async function fetchMoreCollectionProductsAction(params: {
  handle: string;
  after: string | null;
  sortKey?: CollectionSortKey;
  reverse?: boolean;
  filters?: Array<Record<string, unknown>>;
}): Promise<{ nodes: Product[]; pageInfo: PageInfo } | null> {
  const collection = await getCollectionByHandle({
    handle: params.handle,
    first: 24,
    after: params.after,
    sortKey: params.sortKey ?? "BEST_SELLING",
    reverse: params.reverse ?? false,
    filters: params.filters,
  });

  if (!collection) return null;
  return {
    nodes: collection.products.nodes,
    pageInfo: collection.products.pageInfo,
  };
}
