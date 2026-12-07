import {defineShopifyRouteTemplates} from '@shopify/hydrogen';

/**
 * Shared Shopify route templates manifest.
 * Standard Shopify URLs (/products/:handle, /collections/:handle, /collections, /search, /cart)
 * are used directly; collection-scoped product URLs redirect to canonical /products/:productHandle.
 */
export const routeTemplates = defineShopifyRouteTemplates({
  productInCollection: '/products/:productHandle',
});
