# Jellymins Backend & API Contract (For Frontend Developers)

All Shopify communication runs through Hydrogen `2026-10` on the Next.js server (`src/proxy.ts` + `src/lib/`). Private tokens and customer session tokens never leave the server.

> [!NOTE]
> While the Shopify store has 0 products, `USE_MOCK_PRODUCTS=true` in `.env` enables temporary mock preview products (see [mock-products.md](file:///home/unshakensoul/jellymins/docs/mock-products.md)). Live Shopify data automatically takes over once products are synced.

---

## 1. HTTP Endpoints Handled Automatically

Handled by Hydrogen in `src/proxy.ts` (no Next.js page/route files needed):

| Route | Method(s) | Purpose |
|---|---|---|
| `/api/cart` | `GET`, `POST` | Read or mutate the buyer cart (syncs buyer identity if logged in) |
| `/api/predictive-search` | `GET` | Predictive search (`?q=...&limit=...&types=...`) |
| `/api/2026-10/graphql.json` | `POST` | Same-origin Storefront API proxy for client widgets |
| `/account/login` | `GET` | Redirects to Shopify OAuth login (`?return_to=/account`) |
| `/account/authorize` | `GET` | OAuth callback (exchanges code, sets encrypted `HttpOnly` cookie) |
| `/account/refresh` | `GET` | Refreshes expired access token (`?return_to=...`) |
| `/account/logout` | `POST` | Same-origin POST logout (clears cookie + redirects to Shopify logout) |
| `/account/widget-data` | `GET` | JSON state for Shopify `<shopify-account>` widget |
| `/checkout` | `GET` | Redirects to Shopify Managed Checkout for current cart |
| `/cart/{variantId}:{qty}` | `GET` | Shopify cart permalink → checkout |
| `/.well-known/ucp` | `GET`, `HEAD` | Shopify UCP discovery profile |
| `/graphiql` | `GET` | Storefront GraphiQL explorer (development only) |

> [!IMPORTANT]
> For `/account/login` and `/account/logout`, always use plain HTML `<a href="/account/login?return_to=/account">` and `<form method="post" action="/account/logout">`—**never** `next/link` or `fetch`, because these endpoints return raw external OAuth redirects.

App-owned API routes:
- `GET /api/health` (`?check=shopify` pings live Storefront API)
- `POST /api/webhooks/shopify` (HMAC-verified cache tag revalidation)
- `GET /sitemap.xml` & `GET /robots.txt`

---

## 2. Server Component Data Services (RSC)

Import directly in Next.js **Server Components** (`src/app/...`):

### Catalog & Navigation (`src/lib/services/catalog.ts`)
- `getShopInfo()` → Store name, primary domain, currency (`INR`).
- `getMenu(handle = 'main-menu')` → Navigation menu tree (3 levels).
- `getCollections({ first, after })` → Cursor-paginated collection list.
- `getCollectionByHandle(handle, searchString, pageSize)` → Collection + products + Search & Discovery `filters` + `pageInfo` (pass `toURLSearchParams(await searchParams).toString()`).
- `getProductByHandle(handle, searchString)` → Full product details, media, options, `selectedOrFirstAvailableVariant`, and variants.
- `searchProducts(query, searchString, pageSize)` → Cursor-paginated Search & Discovery results + facet filters.

### Cart (`src/lib/cart.ts` & `src/lib/cart-server.ts`)
- **Server (`src/lib/cart-server.ts`)**: `getServerCart()` inside a `<Suspense>` boundary after `await connection()`.
- **Client (`src/lib/cart.ts`)**: `'use client'` exports `{ CartProvider, useCart, useSuspenseCart, useCartActions, useCartForm }` and `CartData`.

### Customer Account (`src/lib/services/account.ts`)
- `isCustomerLoggedIn()` → Read-only boolean for header/navbar UI.
- `getCustomerProfile({ refreshAttempted, returnTo })` → `{ status: 'signed-in' | 'signed-out' | 'error', customer? }`.
- `getCustomerOrders({ first, after, refreshAttempted, returnTo })` → Cursor-paginated order history (`orders.pageInfo`, `orders.nodes`).
