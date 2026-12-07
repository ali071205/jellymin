export const shopifyConfig = {
  storeDomain: process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN?.trim() ?? "",
  storefrontToken:
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_API_TOKEN?.trim() ?? "",
  apiVersion:
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_API_VERSION?.trim() || "2026-04",
  customerAccountUrl:
    process.env.NEXT_PUBLIC_SHOPIFY_CUSTOMER_ACCOUNT_URL?.trim() ?? "",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://jsllymins.vercel.app",
};

export function isShopifyConfigured(): boolean {
  const { storeDomain, storefrontToken } = shopifyConfig;
  return (
    Boolean(storeDomain) &&
    Boolean(storefrontToken) &&
    storeDomain !== "your-store.myshopify.com" &&
    storefrontToken !== "your-public-storefront-access-token"
  );
}

export function getStorefrontEndpoint(): string {
  const domain = shopifyConfig.storeDomain.replace(/^https?:\/\//, "");
  return `https://${domain}/api/${shopifyConfig.apiVersion}/graphql.json`;
}
