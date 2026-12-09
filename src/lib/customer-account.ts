import type {ShopifyRequestContext} from '@shopify/hydrogen';
import {
  createCustomerAccountClient,
  createCustomerSession,
} from '@shopify/hydrogen/customer-account';

import {getServerEnv} from './env';

let cachedCustomerSession: ReturnType<typeof createCustomerSession> | null = null;

/**
 * Lazily returns the shared module-scope Customer Account session instance.
 * Reusing across requests deduplicates concurrent token refreshes while avoiding
 * throwing during build or unconfigured preview mode.
 */
export function getCustomerSession() {
  if (!cachedCustomerSession) {
    const env = getServerEnv();
    cachedCustomerSession = createCustomerSession({
      shopId: env.SHOPIFY_SHOP_ID,
      customerAccountApiClientId: env.NEXT_PUBLIC_SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID,
    });
  }
  return cachedCustomerSession;
}

/**
 * Creates a request-scoped Customer Account API GraphQL client.
 */
export function createRequestCustomerAccountClient(requestContext: ShopifyRequestContext) {
  const env = getServerEnv();
  return createCustomerAccountClient({
    shopId: env.SHOPIFY_SHOP_ID,
    requestContext,
  });
}
