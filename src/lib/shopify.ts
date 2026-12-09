import {handleShopifyRoutes, type StorefrontClient} from '@shopify/hydrogen';
import type {WritableCustomerSessionManager} from '@shopify/hydrogen/customer-account';

import {
  getCartHandlers,
  getCustomerAccountHandlers,
  predictiveSearchHandlers,
} from './handlers';
import {routeTemplates} from './route-templates';
import {createCustomerSessionManager} from './session';
import {createRequestStorefrontClient} from './storefront';

function applyResponseHeadersSafely(
  response: Response,
  sessionHeaders: Headers,
  applyShopifyHeaders: (headers: Headers, status: number) => void,
): Response {
  const applyTo = (target: Response) => {
    for (const [name, value] of sessionHeaders) {
      target.headers.append(name, value);
    }
    const existingLink = target.headers.get('link');
    applyShopifyHeaders(target.headers, target.status);
    if (existingLink === null) {
      target.headers.delete('link');
    } else {
      target.headers.set('link', existingLink);
    }
  };

  try {
    applyTo(response);
    return response;
  } catch {
    // Immutable Response (e.g. direct fetch response): clone once so headers can be updated.
    const cloned = new Response(response.body, response);
    applyTo(cloned);
    return cloned;
  }
}

/**
 * Runs Hydrogen-owned Shopify routes before Next.js routing, then delegates unmatched
 * requests to `next` and applies session + Shopify response headers.
 */
export async function handleRequest(
  request: Request,
  next: (
    request: Request,
    storefrontClient: StorefrontClient,
    sessionManager: WritableCustomerSessionManager,
  ) => Promise<Response>,
): Promise<Response> {
  const storefrontClient = createRequestStorefrontClient(request);
  const {requestContext} = storefrontClient;
  const sessionManager = createCustomerSessionManager(request);

  const shopifyResponse = handleShopifyRoutes({
    request,
    requestContext,
    sessionManager,
    storefrontClient,
    routeTemplates,
    rateLimitHandling: 'response',
    handlers: [getCartHandlers(), predictiveSearchHandlers, getCustomerAccountHandlers()],
  });
  if (shopifyResponse) {
    return shopifyResponse;
  }

  const response = await next(request, storefrontClient, sessionManager);
  const sessionHeaders = new Headers((await sessionManager.commit?.()) ?? undefined);

  return applyResponseHeadersSafely(response, sessionHeaders, (headers, status) => {
    requestContext.applyResponseHeaders(headers, status);
  });
}
