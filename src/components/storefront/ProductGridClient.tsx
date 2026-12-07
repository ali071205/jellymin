"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import {
  fetchMoreCollectionProductsAction,
  fetchMoreProductsAction,
} from "@/app/actions/shopify";
import { ProductCard } from "./ProductCard";
import type {
  CollectionSortKey,
  PageInfo,
  Product,
  ProductSortKey,
} from "@/lib/shopify/types";

interface ProductGridClientProps {
  initialProducts: Product[];
  initialPageInfo: PageInfo;
  isConfigured: boolean;
  collectionHandle?: string;
  searchQuery?: string;
  sortKey?: ProductSortKey | CollectionSortKey;
  reverse?: boolean;
  filters?: Array<Record<string, unknown>>;
}

export function ProductGridClient({
  initialProducts,
  initialPageInfo,
  isConfigured,
  collectionHandle,
  searchQuery,
  sortKey = "BEST_SELLING",
  reverse = false,
  filters,
}: ProductGridClientProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [pageInfo, setPageInfo] = useState<PageInfo>(initialPageInfo);
  const [isPending, startTransition] = useTransition();

  const handleLoadMore = () => {
    if (
      !isConfigured ||
      !pageInfo.hasNextPage ||
      !pageInfo.endCursor ||
      isPending
    ) {
      return;
    }

    startTransition(async () => {
      if (collectionHandle) {
        const next = await fetchMoreCollectionProductsAction({
          handle: collectionHandle,
          after: pageInfo.endCursor,
          sortKey: sortKey as CollectionSortKey,
          reverse,
          filters,
        });
        if (next) {
          setProducts((prev) => [...prev, ...next.nodes]);
          setPageInfo(next.pageInfo);
        }
      } else {
        const next = await fetchMoreProductsAction({
          after: pageInfo.endCursor,
          query: searchQuery,
          sortKey: sortKey as ProductSortKey,
          reverse,
        });
        setProducts((prev) => [...prev, ...next.nodes]);
        setPageInfo(next.pageInfo);
      }
    });
  };

  return (
    <div>
      {!isConfigured && (
        <div
          className="active-filter-row"
          style={{ marginBottom: 16 }}
          data-testid="shopify-setup-banner"
        >
          <span>
            Preview Mode — Connect <code>.env.local</code> for live Shopify
            catalog &amp; VasyERP stock
          </span>
          <Link href="/stack" style={{ textDecoration: "none" }}>
            View Tech Stack
          </Link>
        </div>
      )}

      {products.length === 0 ? (
        <div className="empty-state">
          <h3>No matches found</h3>
          <p>Try clearing your filters or searching another keyword.</p>
        </div>
      ) : (
        <div className="product-grid" data-testid="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {isConfigured && pageInfo.hasNextPage && (
        <div
          style={{ display: "flex", justifyContent: "center", marginTop: 28 }}
        >
          <button
            type="button"
            onClick={handleLoadMore}
            disabled={isPending}
            className="primary-button"
          >
            {isPending ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                Loading more...
              </>
            ) : (
              "Load More Styles"
            )}
          </button>
        </div>
      )}
    </div>
  );
}
