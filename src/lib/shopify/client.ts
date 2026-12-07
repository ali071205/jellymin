import {
  getStorefrontEndpoint,
  isShopifyConfigured,
  shopifyConfig,
} from "./config";

export class ShopifyApiError extends Error {
  status: number;
  errors?: unknown;

  constructor(message: string, status = 500, errors?: unknown) {
    super(message);
    this.name = "ShopifyApiError";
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

interface GraphQLResponse<TData> {
  data?: TData;
  errors?: Array<{
    message: string;
    locations?: Array<{ line: number; column: number }>;
    path?: string[];
  }>;
}

export async function shopifyFetch<
  TData,
  TVariables extends Record<string, unknown> = Record<string, never>,
>({
  query,
  variables,
  cache,
  revalidate = 60,
  tags,
}: ShopifyFetchOptions<TVariables>): Promise<TData> {
  if (!isShopifyConfigured()) {
    throw new ShopifyApiError(
      "Shopify Storefront API credentials are not configured.",
      503,
    );
  }

  const fetchInit: RequestInit & {
    next?: { revalidate?: number; tags?: string[] };
  } = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": shopifyConfig.storefrontToken,
    },
    body: JSON.stringify({ query, variables }),
  };

  if (cache === "no-store") {
    fetchInit.cache = "no-store";
  } else {
    fetchInit.next = {
      revalidate,
      ...(tags ? { tags } : {}),
    };
  }

  const response = await fetch(getStorefrontEndpoint(), fetchInit);

  if (!response.ok) {
    throw new ShopifyApiError(
      `Shopify Storefront API responded with ${response.status} ${response.statusText}`,
      response.status,
    );
  }

  const json = (await response.json()) as GraphQLResponse<TData>;

  if (json.errors && json.errors.length > 0) {
    const firstMessage = json.errors[0]?.message ?? "Unknown GraphQL error";
    throw new ShopifyApiError(firstMessage, 400, json.errors);
  }

  if (!json.data) {
    throw new ShopifyApiError("Shopify Storefront API returned empty data.", 502);
  }

  return json.data;
}
