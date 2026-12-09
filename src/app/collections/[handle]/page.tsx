import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CollectionPageClient } from "@/components/storefront/CollectionPageClient";
import { getCollectionByHandle } from "@/lib/shopify/catalog";
import { isShopifyConfigured } from "@/lib/shopify/config";
import type {
  DateSortOption,
  PriceSortOption,
} from "@/lib/shopify/storefront-filters";
import type { CollectionSortKey } from "@/lib/shopify/types";

interface CollectionPageProps {
  params: Promise<{ handle: string }>;
  searchParams: Promise<{ sort?: string; category?: string }>;
}

const SORT_MAP: Record<
  string,
  {
    sortKey: CollectionSortKey;
    reverse: boolean;
    initialPriceSort: PriceSortOption;
    initialDateSort: DateSortOption;
  }
> = {
  "best-selling": {
    sortKey: "BEST_SELLING",
    reverse: false,
    initialPriceSort: "none",
    initialDateSort: "featured",
  },
  newest: {
    sortKey: "CREATED",
    reverse: true,
    initialPriceSort: "none",
    initialDateSort: "newest",
  },
  oldest: {
    sortKey: "CREATED",
    reverse: false,
    initialPriceSort: "none",
    initialDateSort: "oldest",
  },
  "price-asc": {
    sortKey: "PRICE",
    reverse: false,
    initialPriceSort: "low",
    initialDateSort: "featured",
  },
  "price-desc": {
    sortKey: "PRICE",
    reverse: true,
    initialPriceSort: "high",
    initialDateSort: "featured",
  },
};

export async function generateMetadata({
  params,
  searchParams,
}: CollectionPageProps): Promise<Metadata> {
  const { handle } = await params;
  const { category } = await searchParams;
  const collection = await getCollectionByHandle({ handle, first: 1 });
  const baseTitle =
    collection?.title ??
    handle.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const title = category ? `${baseTitle} — ${category}` : baseTitle;

  return {
    title,
    description:
      collection?.description || `Shop ${title} at Jellymin.`,
    alternates: {
      canonical: `/collections/${handle}`,
    },
  };
}

async function CollectionContent({
  params,
  searchParams,
}: CollectionPageProps) {
  const { handle } = await params;
  const { sort = "best-selling", category } = await searchParams;
  const configured = isShopifyConfigured();
  const sortOption = SORT_MAP[sort] ?? SORT_MAP["best-selling"]!;

  const collection = configured
    ? await getCollectionByHandle({
        handle,
        first: 24,
        sortKey: sortOption.sortKey,
        reverse: sortOption.reverse,
      })
    : null;

  if (configured && !collection) {
    notFound();
  }

  const displayTitle =
    collection?.title ??
    handle.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <main className="section-wrap product-section">
      <Link
        href="/#categories"
        className="text-button back-button"
        data-testid="back-to-categories"
      >
        ← Back to Categories
      </Link>

      <CollectionPageClient
        collectionHandle={handle}
        displayTitle={displayTitle}
        categoryFilter={category}
        initialProducts={collection?.products.nodes ?? []}
        initialPageInfo={
          collection?.products.pageInfo ?? {
            hasNextPage: false,
            hasPreviousPage: false,
            startCursor: null,
            endCursor: null,
          }
        }
        isConfigured={configured}
        initialPriceSort={sortOption.initialPriceSort}
        initialDateSort={sortOption.initialDateSort}
        sortKey={sortOption.sortKey}
        reverse={sortOption.reverse}
      />
    </main>
  );
}

export default function CollectionPage({
  params,
  searchParams,
}: CollectionPageProps) {
  return (
    <Suspense fallback={<main className="section-wrap product-section">Loading collection…</main>}>
      <CollectionContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
