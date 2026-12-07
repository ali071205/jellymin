import {createShopifyRequestContext, createStorefrontClient} from '@shopify/hydrogen';

import {getServerEnv} from './env';
import {i18n} from './i18n';

function createStaticClient() {
  const env = getServerEnv();
  return createStorefrontClient({
    type: 'private_no_buyer_context',
    requestContext: createShopifyRequestContext({
      request: {headers: new Headers()},
      i18n,
      locale: i18n.defaultLocale,
    }),
    config: {
      storeDomain: env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN,
      privateStorefrontToken: env.SHOPIFY_PRIVATE_STOREFRONT_ACCESS_TOKEN,
      storefrontId: env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ID,
    },
  });
}

let cachedStaticClient: ReturnType<typeof createStaticClient> | null = null;

/**
 * Module-scoped Storefront API client without buyer context for cacheable catalog reads
 * (collections, products, menus, sitemaps). Safe inside Next.js `"use cache"` functions.
 */
export function getStaticStorefrontClient() {
  if (!cachedStaticClient) {
    cachedStaticClient = createStaticClient();
  }
  return cachedStaticClient;
}
