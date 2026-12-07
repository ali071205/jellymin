import Link from "next/link";
import { CheckCircle2, Clock } from "lucide-react";
import { isShopifyConfigured, shopifyConfig } from "@/lib/shopify/config";

export default function TechStackPage() {
  const configured = isShopifyConfigured();

  const stackRows = [
    {
      component: "Framework",
      tech: "Next.js App Router (v16.5)",
      status: "Active",
      live: true,
    },
    {
      component: "Commerce toolkit",
      tech: "Shopify Hydrogen (@shopify/hydrogen-react)",
      status: configured ? "Connected" : "Ready (Preview Mode)",
      live: configured,
    },
    {
      component: "Frontend & Language",
      tech: "React 19 + Strict TypeScript",
      status: "Active",
      live: true,
    },
    {
      component: "Styling & Animations",
      tech: "CSS Design System + Tailwind CSS + Motion",
      status: "Active",
      live: true,
    },
    {
      component: "Backend & API",
      tech: "Existing Shopify Store (Storefront GraphQL API)",
      status: configured ? shopifyConfig.storeDomain : "Needs .env.local",
      live: configured,
    },
    {
      component: "Inventory & Connectors",
      tech: "VasyERP + Native Shopify Connectors",
      status: configured ? "Synced via Shopify" : "Needs .env.local",
      live: configured,
    },
    {
      component: "Auth & Checkout",
      tech: "Shopify Customer Account API & Shopify Checkout",
      status: shopifyConfig.customerAccountUrl ? "Configured" : "Ready",
      live: Boolean(shopifyConfig.customerAccountUrl),
    },
    {
      component: "Search, Hosting & Testing",
      tech: "Shopify Search & Discovery · Vercel · GitHub · Playwright",
      status: "Active",
      live: true,
    },
  ];

  return (
    <main className="section-wrap product-section">
      <Link href="/" className="text-button back-button">
        ← Back to Shop
      </Link>
      <div className="section-heading">
        <h2>Jellymin Tech Stack &amp; Pages</h2>
        <span>No Custom Backend</span>
      </div>

      <div className="checkout-card" style={{ marginBottom: 24 }}>
        <h3>All Active Storefront Routes</h3>
        <div className="filter-list">
          {[
            { label: "Home (/)", href: "/" },
            { label: "Boys (/collections/boys)", href: "/collections/boys" },
            { label: "Girls (/collections/girls)", href: "/collections/girls" },
            { label: "Search (/search)", href: "/search" },
            { label: "Checkout (/checkout)", href: "/checkout" },
            { label: "Orders (/orders)", href: "/orders" },
            {
              label: "Sample PDP (/products/star-graphic-cotton-tee)",
              href: "/products/star-graphic-cotton-tee",
            },
          ].map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className="filter"
              style={{ textDecoration: "none" }}
            >
              {route.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="checkout-card">
        <h3>Stack &amp; Integration Status</h3>
        <div className="summary-rows">
          {stackRows.map((row) => (
            <div
              key={row.component}
              style={{
                padding: "10px 0",
                borderBottom: "1px solid rgba(17,17,17,0.12)",
                alignItems: "center",
              }}
            >
              <div>
                <strong>{row.component}</strong>
                <div style={{ fontSize: 13, opacity: 0.78 }}>{row.tech}</div>
              </div>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontWeight: 700,
                }}
              >
                {row.live ? <CheckCircle2 size={15} /> : <Clock size={15} />}
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
