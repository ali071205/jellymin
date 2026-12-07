# Shopify GraphQL Storefront API Reference

## Endpoint & Versioning
All Storefront API operations use a single GraphQL `POST` endpoint (no REST API):

```
POST https://{store_name}.myshopify.com/api/2026-10/graphql.json
```

Specify a supported API version in the URL (e.g., `2026-10`).

---

## Authentication Modes

### 1. Tokenless Access
Allows queries without an access token for basic storefront features:
- Products and Collections
- Selling Plans
- Search
- Pages, Blogs, and Articles
- Cart (read/write)

**Limit**: Query complexity limit of **1,000** (`MAX_COMPLEXITY_EXCEEDED` if exceeded).

### 2. Token-Based Authentication
Required for **Product Tags**, **Metaobjects & Metafields**, **Menu (Online Store navigation)**, and **Customers**.

| Mode | Context | Header | Env Variable |
|---|---|---|---|
| **Public Access** | Browser / client-side | `X-Shopify-Storefront-Access-Token` | `NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` |
| **Private Access** | Server-side / SSR / API routes | `Shopify-Storefront-Private-Token` | `SHOPIFY_PRIVATE_STOREFRONT_ACCESS_TOKEN` |

> [!CAUTION]
> Never expose `SHOPIFY_PRIVATE_STOREFRONT_ACCESS_TOKEN` on the client side.

#### Server-Side Buyer IP Header
When making server-side requests on behalf of buyer traffic, include the case-sensitive header:
- `Shopify-Storefront-Buyer-IP: <buyer-ip>`

Without this header, Shopify cannot differentiate buyers, which can cause throttled requests, limited bot protection, or unauthenticated checkout issues. (Not needed for build-time static requests.)

---

## Directives
The Storefront API supports `@defer` for incremental delivery of heavy fields (e.g., `descriptionHtml`, `options`):

```graphql
query productDetails {
  product(handle: "baseball-t-shirt") {
    title
    description
    ... @defer(label: "Extra info") {
      descriptionHtml
      options {
        name
        optionValues { name }
      }
    }
  }
}
```

---

## Rate Limits & Throttling
- **Buyer traffic**: No fixed requests-per-minute limit; scales with buyer IP.
- **Automated traffic**: Bots/crawlers are limited; sign requests with Web Bot Auth for higher limits.
- **Checkout creation**: Throttled per minute (returns HTTP `200` with `THROTTLED` error code). Implement exponential backoff / request queueing if needed.
- **Tokenless complexity**: Max cost of `1,000` per query.
- **Security rejection**: HTTP `430` if traffic appears malicious (ensure `Shopify-Storefront-Buyer-IP` is forwarded).

---

## Error Handling
Many GraphQL/API errors return **HTTP 200 OK** with an `errors` array or mutation `userErrors` field rather than 4xx status codes.

1. **Top-level `errors`**: Validation or execution errors (e.g. `THROTTLED`, `MAX_COMPLEXITY_EXCEEDED`). If validation fails, the mutation does not run; if a server error occurs, verify state before retrying.
2. **Mutation `userErrors`**: Input-level errors containing `{ message, field }`. A mutation is only confirmed successful when both `errors` and `userErrors` are empty.

### Rare HTTP Status Codes
- `400 Bad Request`: Invalid/missing query parameter.
- `402 Payment Required`: Store is frozen.
- `403 Forbidden`: Store marked as fraudulent.
- `404 Not Found`: Deleted or unavailable resource.
- `423 Locked`: Store temporarily unavailable (repeated rate limit violations or fraud risk).
- `5xx`: Shopify internal error (check Shopify status page).
