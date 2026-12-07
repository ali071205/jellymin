# Temporary Mock Products Notice

> [!IMPORTANT]
> The products currently displayed on the storefront are **mock/preview products** (`USE_MOCK_PRODUCTS=true` in `.env`), NOT live Shopify/VasyERP inventory.

## Why Mock Products Are Shown
- The connected Shopify store (`wv3pn6-ue.myshopify.com`) currently contains **0 products** and 1 empty collection (`frontpage`).
- While VasyERP proxy setup and catalog synchronization are pending, [preview.ts](file:///home/unshakensoul/jellymins/src/lib/shopify/preview.ts) provides 8 sample kids' products (using local images in `public/images/`) when `USE_MOCK_PRODUCTS=true`.

## Automatic Live Takeover & Production Rule
- [catalog.ts](file:///home/unshakensoul/jellymins/src/lib/shopify/catalog.ts) **always queries the live Shopify Storefront API first**.
- Mock products are only returned when `USE_MOCK_PRODUCTS=true` **and** Shopify returns `0` products (or a missing collection/product).
- Once real products are synced into Shopify, live Shopify data automatically replaces the mock catalog.
- **Before production launch**: Set `USE_MOCK_PRODUCTS=false` (or remove it) in Vercel environment variables so production never serves mock data.
