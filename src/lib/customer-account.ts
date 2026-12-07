import type {ShopifyRequestContext} from '@shopify/hydrogen';
import {
  createCustomerAccountClient,
  createCustomerSession,
} from '@shopify/hydrogen/customer-account';

import {getServerEnv} from './env';

const env = getServerEnv();

/**
 * Shared module-scope Customer Account session instance.
 * Reusing across requests deduplicates concurrent token refreshes.
 */
export const customerSession = createCustomerSession({
  shopId: env.SHOPIFY_SHOP_ID,
  customerAccountApiClientId: env.NEXT_PUBLIC_SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID,
});

/**
 * Creates a request-scoped Customer Account API GraphQL client.
 */
export function createRequestCustomerAccountClient(requestContext: ShopifyRequestContext) {
  return createCustomerAccountClient({
    shopId: env.SHOPIFY_SHOP_ID,
    requestContext,
  });
}
