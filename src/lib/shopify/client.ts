import {getStaticStorefrontClient} from '@/lib/storefront-static';
import {isShopifyConfigured} from './config';

export class ShopifyApiError extends Error {
  status: number;
  errors?: unknown;

  constructor(message: string, status = 500, errors?: unknown) {
    super(message);
    this.name = 'ShopifyApiError';
    this.status = status;
    this.errors = errors;
  }
}

interface ShopifyFetchOptions<TVariables extends Record<string, unknown>> {
  query: string;
  variables?: TVariables;
  cache?: RequestCache;
  revalidate?: number;
  tags?: string[];
}

/**
 * Server-side Storefront API executor backed by Hydrogen 2026-10's private Storefront client.
 */
export async function shopifyFetch<
  TData,
  TVariables extends Record<string, unknown> = Record<string, never>,
>({query, variables}: ShopifyFetchOptions<TVariables>): Promise<TData> {
  if (!isShopifyConfigured()) {
    throw new ShopifyApiError('Shopify Storefront API credentials are not configured.', 503);
  }

  const client = getStaticStorefrontClient();
  const result = await client.graphql(
    query as unknown as Parameters<typeof client.graphql>[0],
    variables ? {variables: variables as never} : undefined,
  );

  if (result.errors && result.errors.length > 0) {
    const firstMessage = result.errors[0]?.message ?? 'Unknown GraphQL error';
    throw new ShopifyApiError(firstMessage, 400, result.errors);
  }

  if (!result.data) {
    throw new ShopifyApiError('Shopify Storefront API returned empty data.', 502);
  }

  return result.data as TData;
}
