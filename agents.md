# AGENTS.md — Jallymins

## 1. Project Overview

Jsllymins is a custom headless Shopify e-commerce website for an existing client with 4,000+ products.

The objective is to build a premium, modern, highly interactive and production-ready storefront while retaining the client's existing Shopify store, VasyERP inventory system and other business software.

We are replacing the storefront, not the existing commerce infrastructure.

## 2. Technology Stack

- **Framework:** Next.js App Router
- **Frontend:** React + TypeScript
- **Commerce Toolkit:** Shopify Hydrogen
- **Styling:** Tailwind CSS
- **Animations:** Motion / GSAP
- **Backend:** Existing Shopify store
- **API:** Shopify Storefront GraphQL API
- **Inventory:** VasyERP
- **Authentication:** Shopify Customer Account API
- **Checkout:** Shopify Checkout
- **Search:** Shopify Search & Discovery
- **Deployment:** Vercel
- **Version Control:** GitHub
- **Testing:** Playwright

## 3. System Architecture

Custom Storefront (Next.js + Hydrogen)
↕ Shopify Storefront API
Existing Shopify Store
↕ Native Connectors / APIs
VasyERP + Second Business Software

Shopify manages products, customers, orders, carts, payments and checkout. VasyERP manages inventory and existing business operations.

The second software and connector capabilities must be verified before implementation.

## 4. Core Development Rules

- Follow the selected technology stack.
- Inspect the existing codebase before implementing changes.
- Reuse existing components, utilities and functionality.
- Do not create a separate commerce backend or product database unless explicitly approved.
- Do not duplicate functionality already provided by Shopify.
- Maintain modular, scalable and reusable architecture.
- Avoid unnecessary dependencies and overengineering.
- Do not modify unrelated functionality.
- Use strict TypeScript and avoid unnecessary `any` types.
- Never expose API secrets or hardcode credentials.

## 5. Design and UI/UX Rules

- Build a distinctive, premium and brand-specific e-commerce experience.
- Avoid generic AI-generated designs and repetitive layouts.
- Maintain consistent colors, typography, spacing and visual hierarchy.
- Prioritize product photography and customer experience.
- Reuse high-quality existing components instead of building everything from scratch.
- Customize imported components to match the brand identity.
- Ensure responsive layouts across desktop, tablet and mobile.
- Include loading, empty, error and success states.
- Follow accessibility standards and keyboard navigation.
- Prioritize usability and conversion over decorative effects.

## 6. Animation Rules

- Use Motion for microinteractions, transitions and interactive components.
- Use GSAP for complex animations and scroll-based storytelling when necessary.
- Prefer smooth, purposeful and lightweight animations.
- Avoid excessive effects that distract from products.
- Prefer transform and opacity animations.
- Prevent layout shifts and unnecessary re-renders.
- Respect reduced-motion preferences.
- Verify animations on mobile and lower-powered devices.

## 7. Shopify and ERP Integration Rules

- Use the existing Shopify store as the commerce backend.
- Fetch real product data through the Storefront API.
- Preserve Shopify product IDs, variant IDs and SKU mappings.
- Use Shopify Cart API and managed checkout.
- Never hardcode production prices, products or inventory.
- Keep Admin API and ERP credentials server-side.
- Prefer existing software connectors over custom middleware.
- Prevent duplicate products, orders and inventory conflicts.
- Verify synchronization of products, pricing, inventory and orders.
- Do not modify live inventory or production data without authorization.

## 8. Performance and SEO Rules

- Use React Server Components where appropriate.
- Minimize client-side JavaScript and unnecessary hydration.
- Never fetch all 4,000+ products simultaneously.
- Implement cursor-based pagination and API-based filtering.
- Use responsive images, lazy loading and Shopify CDN.
- Implement appropriate caching and revalidation.
- Avoid shared caching of private customer and cart data.
- Optimize Core Web Vitals.
- Implement dynamic metadata, structured data, sitemap and canonical URLs.
- Preserve existing SEO URLs or configure appropriate redirects.

## 9. MCP Servers and Component Resources

Automatically use relevant tools before implementing features from scratch.

| Resource | When to use |
|---|---|
| 21st.dev MCP | Component discovery and creative UI inspiration |
| shadcn/ui MCP | Accessible, reusable foundational components |
| Magic UI | Visual effects and polished animations |
| Motion Primitives | Transitions and microinteractions |
| Commercn | E-commerce components and page sections |
| Commerce UI | Product cards, galleries and shopping interfaces |
| Firecrawl MCP | Research, documentation and reference websites |
| Playwright MCP | Browser testing and visual verification |

Access component libraries through supported registries or installation methods. Check compatibility, dependencies and licensing before importing components.

## 10. Agent Skills

Automatically load and follow installed skills when relevant to the current task.

| Skill | Purpose |
|---|---|
| Frontend Design | Distinctive, professional frontend design |
| UI/UX Pro Max | Design systems, typography and user experience |
| Impeccable | Visual refinement and design critique |
| React Best Practices | React and Next.js performance |
| Web Design Guidelines | Accessibility and responsive design |
| Composition Patterns | Maintainable React architecture |
| Hydrogen Skills | Shopify storefront integration |
| 21st UI Skill | Component discovery and implementation |
| Webapp Testing | Functional and visual testing |

Do not load every skill for every task. Select relevant skills automatically to minimize context usage.

## 11. Agent Workflow

1. Understand the task and inspect existing code.
2. Load relevant skills and MCP tools.
3. Research existing components and official documentation.
4. Plan the simplest suitable implementation.
5. Implement using the established architecture.
6. Test functionality, responsiveness and visual quality.
7. Fix identified issues before completion.
8. Provide a concise implementation summary.

## 12. Testing and Deployment Rules

- Use Playwright to verify important user journeys.
- Test product browsing, searching, filtering, cart and checkout.
- Test loading states, errors and edge cases.
- Verify desktop and mobile layouts.
- Run TypeScript checks, linting and production builds.
- Use preview deployments before production deployment.
- Never perform unauthorized production purchases or destructive operations.
- Never commit API keys or environment secrets.
- Do not mark tasks complete without verification.

## 13. Communication Rules

- Be short, concise and direct.
- Minimize token usage without sacrificing implementation quality.
- Avoid lengthy explanations, unnecessary comments and repetition.
- Focus on execution rather than discussing execution.
- Make reasonable assumptions for non-critical decisions.
- Ask questions only when essential.
- Report important changes, blockers, errors and test results.
- Never claim successful implementation without verification.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
