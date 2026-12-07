# VasyERP — Shopify Integration Reference

> [!NOTE]
> Compiled from VasyERP's supplied Shopify Integration Guide PDF (`VASYERP`) and `vasy.ai`. Public self-serve API docs are not published on `vasy.ai`; VasyERP configures and manages the integration proxy through their technical support/onboarding team.

---

## 1. Architecture & Storefront Separation
- **Do not connect the custom Next.js storefront directly to VasyERP.**
- VasyERP integrates directly with the **Existing Shopify Store** via a separate authorized Shopify Custom App (`VASYERP`) and Vasy's proxy service.
- Our custom storefront reads products, inventory, and pricing from **Shopify Storefront GraphQL API** and submits orders through **Shopify Checkout**, which then syncs to VasyERP via webhooks.

---

## 2. Setup Steps (From VasyERP Guide)

### Step 1: Proxy Configuration
- Request VasyERP's technical team to configure the Shopify integration proxy first (mention the exact Shopify domain on which the token is generated in the cloud ticket).

### Step 2: Shopify Custom App (`VASYERP`)
In Shopify Admin → **Settings → Apps → Develop apps**:
- **App Name**: `VASYERP` (separate from the `jellymins storefront` headless app)
- **Redirect URLs**:
  - `http://localhost:8080`
  - `https://shopifyservice.vasyerp.com`
  - `https://shopifyservicepr.vasyerp.com`
- **Security / API Version Note**: The PDF instructs selecting *ALL* scopes and mentions `2025-04` (app) / `2024-04` (webhooks). Per project rules, request **least-privilege scopes** and confirm the current supported Shopify API version and OAuth token handling with VasyERP.

### Step 3: VasyERP Dashboard Configuration
In VasyERP → **Settings → Integration → eCommerce → Shopify**:
- Enter Shopify **API Key**, **Admin API Access Token** (`shpat_...`), and **Domain Name** (first created `.myshopify.com` domain).
- Enable **Activate Service / Start with Shopify**.
- **Mandatory for Paid Orders**: Add **Bank Details** on the VasyERP *My Profile* page.

---

## 3. Webhook Endpoints
Configure in Shopify Admin → **Settings → Notifications → Webhooks** (Format: `JSON`).
Replace `{companyId}` with the merchant's VasyERP `companyId`.

| Event | Regular Merchant Endpoint | Premium Merchant Endpoint |
|---|---|---|
| **Product Create** | `https://shopifyservice.vasyerp.com/shopify/webhook/product/sync/{companyId}` | `https://shopifyservicepr.vasyerp.com/shopify/webhook/product/sync/{companyId}` |
| **Product Update** | `https://shopifyservice.vasyerp.com/shopify/webhook/product/update/{companyId}` | `https://shopifyservicepr.vasyerp.com/shopify/webhook/product/update/{companyId}` |
| **Product Delete** | `https://shopifyservice.vasyerp.com/shopify/webhook/product/delete/{companyId}` | `https://shopifyservicepr.vasyerp.com/shopify/webhook/product/delete/{companyId}` |
| **Order Create** | `https://shopifyservice.vasyerp.com/shopify/webhook/order/create/{companyId}` | `https://shopifyservicepr.vasyerp.com/shopify/webhook/order/create/{companyId}` |
| **Order Cancel** | `https://shopifyservice.vasyerp.com/shopify/webhook/order/cancel/{companyId}` | `https://shopifyservicepr.vasyerp.com/shopify/webhook/order/cancel/{companyId}` |
| **Order Delete** | `https://shopifyservice.vasyerp.com/shopify/webhook/order/delete/{companyId}` | `https://shopifyservicepr.vasyerp.com/shopify/webhook/order/delete/{companyId}` |

*(Orders appear in VasyERP under **POS → Online Order List**.)*

---

## 4. Product Sync Rules & Limitations
- **Shopify → VasyERP**:
  - Requires VasyERP to enable **bulk webhooks** on the backend.
  - Enable **Auto Generate Barcode** under Inventory Settings if SKUs are missing in Shopify.
  - `Product Type` → ERP `Category` (new categories map to `'Other'` department); `Vendor` → ERP `Brand`.
  - **Quantity** and **UOM** sync **only on initial create** (subsequent Shopify updates do NOT resync quantity or UOM to ERP).
  - **GST** and **Purchase Price** are **not** synced.
- **VasyERP → Shopify** *(Proposed Inventory Authority)*:
  - Multi-batch quantities are combined and synced to Shopify.
  - **UOM** is not synced from ERP to Shopify.
  - Latest batch price is synced if **Online Price** is not configured.
  - If uploaded via Excel in ERP, verify attribute data in *Product Variant Update Excel* before syncing.

---

## 5. Checkout & Order Requirements (Critical for Storefront/Checkout)
- **First Name** and **Last Name** must be mandatory (otherwise customer name is missing in VasyERP Order List).
- **Email** and **Phone Number** must be mandatory.
- **Complete shipping/billing address** is required (incomplete addresses may block ERP order sync).
- **Additional charge names** (if any) may only use: letters, numbers, `_`, `,`, `.`, `&`, `*`, and `-`.

---

## 6. Serviceability (PIN-Code Branch Routing) — Caution
- Routes orders to branches based on customer PIN code (falls back to **HQ** if unmatched).
- **Warning**: When enabled, **only Head Office (HO) stock** is displayed on Shopify, and if Negative Selling is disabled in both Shopify and ERP, branch stock can still go negative when stock is unavailable.
- **Do not enable Serviceability without explicit approval and testing.**

---

## 7. Pending Verification with VasyERP Team
1. Proxy status, `companyId`, and merchant tier (regular vs. premium endpoint).
2. Supported Shopify API/webhook versions and offline token renewal/rotation compatibility (Shopify's newer custom apps vs. legacy `shpat_` flow).
3. Continuous inventory sync frequency and simultaneous online/offline stock handling.
4. Whether refunds, partial returns, fulfillment, and tracking sync are supported in the current version (the PDF only documents create/cancel/delete, while `vasy.ai` advertises fulfillment/tracking sync).
