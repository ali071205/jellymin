# AGENTS.md — Jellymins

## 1. Project Overview
Jellymins is a custom headless Shopify e-commerce storefront for a children's brand with 4,000+ products.
We are replacing only the customer-facing storefront while retaining the existing Shopify store, VasyERP, and other business software.

- **Primary Objectives**: Distinctive, mobile-first, accessible, high-converting shopping experience; real-time Shopify product, pricing, and availability data; avoid unnecessary backend/database development; deploy on Vercel.
- **Core Principles**: Keep Shopify as the commerce backend and VasyERP as the proposed inventory authority. Reuse existing software and production-ready components. Verify before deploying.

## 2. Technology Stack (Fixed — do not change without approval)
| Layer | Technology |
|---|---|
| Frontend | Next.js App Router, React, TypeScript (strict), Tailwind CSS |
| UI & Motion | shadcn/ui & selected registries, Motion (microinteractions), GSAP (complex sequences only) |
| Commerce & Auth | Shopify Hydrogen (Next.js compatible), Storefront GraphQL API, Customer Account API, Cart API, Managed Checkout, Search & Discovery |
| Inventory & Ops | VasyERP (via Vasy's integration proxy) |
| Infra & QA | Vercel (hosting), GitHub (VCS), Playwright (E2E & visual testing) |

## 3. System Architecture
```
Custom Storefront (Next.js + Hydrogen + React + TS) ↔ Shopify Storefront API ↔ Existing Shopify Store ↔ Vasy Proxy ↔ VasyERP
                                                                                         ↕
                                                                      Second Business Software (pending)
```
- Shopify manages commerce data, products, carts, customers, orders, and checkout.
- VasyERP manages inventory, billing, and business operations via Vasy's technical team's proxy.

## 4. Core Development Rules
- Inspect existing code before making changes; reuse existing components, hooks, utilities, and services.
- Keep implementations simple, modular, strictly typed, and maintainable; avoid unnecessary dependencies, abstractions, or duplicate code.
- Do not build a separate commerce backend, product database, or duplicate Shopify functionality.
- Preserve working features during redesigns; do not modify unrelated functionality.
- Never hardcode credentials or expose private API tokens; verify official docs before using unfamiliar APIs.

## 5. Design, UI/UX & Animation Rules
- **Brand & UX**: Mobile-first, with yellow as the primary brand color. Create a playful, premium children's experience that balances child-friendly visuals with usability and trust for parents.
- **Visual Quality**: Prioritize product photography, clear navigation, search/filters, and purchase actions over decorative effects. Avoid generic AI layouts, excessive gradients, and repetitive card designs.
- **States & A11y**: Always include loading, empty, error, and success states. Ensure keyboard navigation, semantic HTML, and WCAG accessibility.
- **Animations**: Use Motion for microinteractions/transitions and GSAP only for complex sequences. Prefer `transform` and `opacity`; avoid unnecessary animations on product listings and checkout; prevent layout shifts (CLS) and re-renders; respect `prefers-reduced-motion`; test on mobile/low-power devices.

## 6. MCP Servers, Registries & Agent Skills
Search existing registries before building complex UI from scratch, customize imported components to match the brand, and verify compatibility, accessibility, and licensing. Report unavailable MCP tools instead of pretending to use them.

- **UI Registries & MCPs**: 21st.dev (`21st.dev/mcp`), shadcn/ui (`ui.shadcn.com/docs/mcp`), Magic UI (`magicui.design`), Motion Primitives (`motion-primitives.com`), Commercn, Commerce UI.
- **Research & Testing MCPs**: Firecrawl (external docs/references), Playwright (browser & visual testing).
- **Agent Skills**: Load task-relevant skills automatically before implementation (`frontend-design`, `ui-ux-pro-max`, `impeccable`, `vercel-react-best-practices`, `web-design-guidelines`, `vercel-composition-patterns`, Hydrogen skills, 21st UI, `webapp-testing`). Do not load every skill for every task.

## 7. Shopify Integration Rules
- Connect to the client's existing Shopify store; never create another production store.
- Use official Hydrogen utilities compatible with Next.js, Storefront GraphQL API, Customer Account API, Cart API, and Shopify managed checkout.
- Preserve Shopify product IDs, variant IDs, handles, and SKUs. Validate prices, variants, and availability; never hardcode production product data.
- Keep private Storefront/Admin API tokens server-side; use supported API versions; verify existing Shopify apps work headlessly and products are published to the storefront sales channel.

## 8. VasyERP Integration Rules (Ref: VASYERP V1.0.2)
- **Architecture**: Use VasyERP's existing Shopify integration and a separate authorized Shopify app. Do not build custom ERP middleware unless approved, never connect the browser directly to VasyERP, and keep ERP credentials separate from storefront credentials.
- **Configuration**: Obtain the correct Vasy company ID; verify regular vs. premium merchant webhook endpoints; confirm current Shopify API/auth compatibility; check token expiration/renewal; request minimum necessary permissions (do not blindly follow outdated API versions or all-permission instructions in the PDF).
- **Product Sync**: Vasy supports two-way sync, with VasyERP as the proposed primary inventory authority. Verify SKU uniqueness, barcodes, and product/variant mappings before bulk sync to prevent duplicates; test representative products first; configure/validate Online Price. Do not assume Shopify quantity updates sync back to VasyERP, or that GST, purchase price, UOM, images, or descriptions sync fully.
- **Webhooks**: Documented events are product create/update/delete and order create/cancel/delete (use merchant-specific endpoints). Do not assume refunds, partial returns, fulfillment, or tracking sync without verification.
- **Order Requirements**: Checkout must require first/last name, email, phone, and complete customer address. Bank details must be configured in VasyERP for paid orders; additional charge names must follow Vasy's character rules.
- **Inventory & Serviceability**: Verify continuous inventory sync frequency, simultaneous online/offline purchases, and post-order/cancellation stock updates. Do not enable Serviceability (PIN-code order routing) without approval and testing—it exposes only head-office stock to Shopify and carries branch-allocation and negative-stock risks.

## 9. Performance Rules (Targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1)
- Use React Server Components where appropriate; minimize client JS and unnecessary hydration.
- Never fetch all 4,000+ products at once; use cursor-based pagination and Shopify API search/filtering.
- Use responsive images via Shopify CDN and lazy-load non-critical components/images.
- Use short cache TTLs for inventory-sensitive data; never share-cache private customer or cart data; avoid full-page rebuilds per individual product update.

## 10. SEO Rules
- Generate dynamic product/collection metadata, canonical URLs, `sitemap.xml`, `robots.txt`, and valid product structured data.
- Server-render important content; use semantic HTML and descriptive image `alt` text.
- Preserve existing product URLs where possible (configure 301 redirects if changed).
- Prevent indexing of filter-generated duplicate pages and development/preview environments.

## 11. Security Rules
- Never commit secrets or expose Shopify Admin API / VasyERP credentials.
- Validate external API inputs/responses and verify webhook authenticity for any endpoints we implement.
- Use least-privilege permissions; avoid logging customer PII; keep test and production environments separate.
- Never run destructive production ops, unauthorized bulk syncs/inventory changes, or send confidential client data to external MCPs.

## 12. Testing & Deployment Rules
- **Testing (Playwright + TypeScript + Lint + Build)**: Verify homepage/nav, PLPs/collections, PDP/variant selection, search/filters, cart creation/updates, checkout redirect, customer auth, VasyERP order sync, price/stock consistency, mobile/tablet/desktop responsiveness, animations/a11y, and loading/empty/error states. Run `tsc`, lint, and production build before completion; never claim unverified work passes.
- **Deployment (Vercel via GitHub)**: Maintain separate dev, preview, and production environments with secure env vars. Test previews before prod; preserve the existing live site until domain cutover is approved; maintain a rollback plan. Never deploy Vasy's proxy/ERP server on Vercel or unverified changes to production.

## 13. Agent Workflow & Communication
- **Workflow**: Understand requirements → Inspect existing code → Load relevant skills/MCPs → Choose simplest solution → Implement → Test (functionality, design, performance) → Fix issues → Report concise summary.
- **Communication**: Be short, concise, and direct. Focus on implementation, make reasonable assumptions for non-critical decisions, ask only when essential, distinguish verified facts from assumptions, and never hide failed tests or incomplete work.

## 14. Pending Verification (Do not assume operational until verified)
- Vasy proxy configuration, company ID, merchant type, and access token renewal support.
- Shopify API version compatibility and existing Shopify app compatibility.
- Continuous inventory sync, existing product/variant mappings, and refund/return/fulfillment sync.
- Second business software integration and Vercel commercial hosting plan.

## 15. Official Documentation
- Shopify: [Hydrogen](https://shopify.dev/docs/storefronts/hydrogen) | [Storefront API](https://shopify.dev/docs/api/storefront/latest) | [Admin API](https://shopify.dev/docs/api/admin-graphql/latest) | [Customer API](https://shopify.dev/docs/api/customer/latest) | [Webhooks](https://shopify.dev/docs/apps/build/webhooks)
- Platform: [Next.js](https://nextjs.org/docs) | [Vercel](https://vercel.com/docs) | [VasyERP API](https://docs.vasyerp.com/)
