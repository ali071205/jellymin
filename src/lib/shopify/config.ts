export const shopifyConfig = {
  storeDomain: process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN?.trim() ?? '',
  storefrontToken:
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim() ||
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_API_TOKEN?.trim() ||
    '',
  apiVersion:
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_API_VERSION?.trim() || '2026-10',
  customerAccountUrl: '/account',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'http://localhost:3000',
};

export function isShopifyConfigured(): boolean {
  const {storeDomain} = shopifyConfig;
  return Boolean(storeDomain) && storeDomain !== 'your-store.myshopify.com';
}

export function getStorefrontEndpoint(): string {
  const domain = shopifyConfig.storeDomain.replace(/^https?:\/\//, '');
  return `https://${domain}/api/${shopifyConfig.apiVersion}/graphql.json`;
}
