import {getCartHandlers} from '@/lib/handlers';
import {getReadonlyCustomerSessionManager} from '@/lib/session';
import {getStorefrontClient} from '@/lib/storefront';

/**
 * Loads the current buyer's cart on the server without caching.
 * Call inside a dynamic `<Suspense>` boundary after `connection()`.
 */
export async function getServerCart() {
  const [storefrontClient, sessionManager] = await Promise.all([
    getStorefrontClient(),
    getReadonlyCustomerSessionManager(),
  ]);

  const result = await getCartHandlers().get({
    storefrontClient,
    sessionManager,
    requestContext: storefrontClient.requestContext,
  });

  return result.data;
}
