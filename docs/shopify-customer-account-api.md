# Shopify Customer Account API — `jellymins storefront`

## Overview
- **Client Type**: Public (web app)
- **Shop ID**: `102861635866`
- **Client ID**: `NEXT_PUBLIC_SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID` (stored in `.env`)

> [!NOTE]
> Customer Account API permissions are shared across all Headless channel storefronts.

---

## OAuth Endpoints
Configured in `.env`:
- **Authorization**: `https://shopify.com/authentication/102861635866/oauth/authorize`
- **Token**: `https://shopify.com/authentication/102861635866/oauth/token`
- **Logout**: `https://shopify.com/authentication/102861635866/logout`

---

## Enabled Permissions (9 of 13)
| Scope Group | Selected |
|---|---|
| Customers | 2 of 2 |
| Orders | 1 of 2 |
| Draft Orders | 1 of 1 |
| Store Credits | 0 of 2 |
| Markets | 1 of 1 |
| Companies | 2 of 2 |
| Subscription Contracts | 2 of 2 |
| Metaobjects | 0 of 1 |

---

## Pending Application Setup (Shopify Admin)
The following HTTPS URLs still need to be configured in the Shopify Headless channel settings before auth flows can run:
- **Callback URI(s)** *(required)*
- **JavaScript origin(s)**
- **Logout URI** *(must match query strings exactly if included)*
