import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { ProductGridClient } from "@/components/storefront/ProductGridClient";
import { getProducts } from "@/lib/shopify/catalog";
import { isShopifyConfigured } from "@/lib/shopify/config";
import { searchPreviewProducts } from "@/lib/shopify/preview";

export const dynamic = "force-dynamic";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({
  searchParams,
}: SearchPageProps): Promise<Metadata> {
  const { q = "" } = await searchParams;
  return {
    title: q ? `Search: ${q}` : "Search Catalog",
    description: "Search Jellymin products via Shopify Search & Discovery.",
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = "" } = await searchParams;
  const trimmed = q.trim();
  const configured = isShopifyConfigured();

  const results = configured
    ? await getProducts({
        first: 24,
        query: trimmed || undefined,
        sortKey: trimmed ? "RELEVANCE" : "BEST_SELLING",
      })
    : {
        nodes: searchPreviewProducts(trimmed),
        pageInfo: {
          hasNextPage: false,
          hasPreviousPage: false,
          startCursor: null,
          endCursor: null,
        },
      };

  return (
    <main className="section-wrap product-section">
      <Link href="/" className="text-button back-button">
        ← Back to Shop
      </Link>

      <div className="section-heading">
        <h2>{trimmed ? `Results for “${trimmed}”` : "Search Catalog"}</h2>
        <span>{results.nodes.length} styles</span>
      </div>

      <form
        action="/search"
        method="get"
        role="search"
        className="search-field-full"
        style={{ maxWidth: 480, marginBottom: 22 }}
      >
        <Search size={15} className="search-lead-icon" />
        <input
          type="search"
          name="q"
          defaultValue={trimmed}
          placeholder="Search tees, hoodies..."
          aria-label="Search catalog"
        />
      </form>

      <ProductGridClient
        initialProducts={results.nodes}
        initialPageInfo={results.pageInfo}
        isConfigured={true}
        searchQuery={trimmed || undefined}
        sortKey={trimmed ? "RELEVANCE" : "BEST_SELLING"}
      />
    </main>
  );
}
