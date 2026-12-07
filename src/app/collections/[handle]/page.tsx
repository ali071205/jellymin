import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGridClient } from "@/components/storefront/ProductGridClient";
import { getCollectionByHandle } from "@/lib/shopify/catalog";
import { isShopifyConfigured } from "@/lib/shopify/config";
import { getPreviewCollectionProducts } from "@/lib/shopify/preview";
import type { CollectionSortKey } from "@/lib/shopify/types";

export const revalidate = 60;

interface CollectionPageProps {
  params: Promise<{ handle: string }>;
  searchParams: Promise<{ sort?: string }>;
}

const SORT_MAP: Record<
  string,
  { sortKey: CollectionSortKey; reverse: boolean; label: string }
> = {
  "best-selling": {
    sortKey: "BEST_SELLING",
    reverse: false,
    label: "Featured",
  },
  newest: { sortKey: "CREATED", reverse: true, label: "Newest" },
  "price-asc": {
    sortKey: "PRICE",
    reverse: false,
    label: "Price: Low to high",
  },
  "price-desc": {
    sortKey: "PRICE",
    reverse: true,
    label: "Price: High to low",
  },
};

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { handle } = await params;
  const collection = await getCollectionByHandle({ handle, first: 1 });
  const title =
    collection?.title ??
    handle.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return {
    title,
    description:
      collection?.description || `Shop the ${title} collection at Jellymin.`,
    alternates: {
      canonical: `/collections/${handle}`,
    },
  };
}

export default async function CollectionPage({
  params,
  searchParams,
}: CollectionPageProps) {
  const { handle } = await params;
  const { sort = "best-selling" } = await searchParams;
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

  const products = configured
    ? (collection?.products.nodes ?? [])
    : getPreviewCollectionProducts(handle, sort);

  return (
    <main className="section-wrap product-section">
      <Link href="/" className="text-button back-button">
        ← Back to Shop
      </Link>

      <div className="section-heading">
        <h2>{displayTitle} Collection</h2>
        <span>{products.length} styles</span>
      </div>

      <div className="filter-list" style={{ marginBottom: 18 }}>
        {Object.entries(SORT_MAP).map(([key, item]) => (
          <Link
            key={key}
            href={`/collections/${handle}?sort=${key}`}
            className={sort === key ? "filter active" : "filter"}
            style={{ textDecoration: "none" }}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <ProductGridClient
        initialProducts={products}
        initialPageInfo={
          collection?.products.pageInfo ?? {
            hasNextPage: false,
            hasPreviousPage: false,
            startCursor: null,
            endCursor: null,
          }
        }
        isConfigured={true}
        collectionHandle={handle}
        sortKey={sortOption.sortKey}
        reverse={sortOption.reverse}
      />
    </main>
  );
}
