import {createShopifyRequestContext, createStorefrontClient} from '@shopify/hydrogen';
import {headers} from 'next/headers';
import {cache} from 'react';

import {getBuyerIp} from './buyer-ip';
import {getServerEnv} from './env';
import {i18n} from './i18n';

/**
 * Creates a request-scoped private Storefront API client forwarding the buyer IP.
 * Use for cart, personalized data, and Hydrogen request handlers.
 */
export function createRequestStorefrontClient(request: Pick<Request, 'headers'> & {url?: string}) {
  const env = getServerEnv();
  const requestContext = createShopifyRequestContext({
    request,
    i18n,
    buyerIp: getBuyerIp(request.headers),
  });

  return createStorefrontClient({
    type: 'private',
    requestContext,
    config: {
      storeDomain: env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN,
      privateStorefrontToken: env.SHOPIFY_PRIVATE_STOREFRONT_ACCESS_TOKEN,
      storefrontId: env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ID,
    },
  });
}

/**
 * Per-request memoized Storefront API client for Next.js Server Components and Route Handlers.
 */
export const getStorefrontClient = cache(async () => {
  const requestHeaders = await headers();
  return createRequestStorefrontClient({headers: requestHeaders});
});
