"use client";

import { useState, useTransition } from "react";
import { Loader2, Store } from "lucide-react";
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
    if (!pageInfo.hasNextPage || !pageInfo.endCursor || isPending) return;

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

  if (!isConfigured) {
    return (
      <div className="empty-state" data-testid="shopify-setup-banner">
        <Store size={36} style={{ margin: "0 auto 10px" }} />
        <h3>Connect Your Existing Shopify Store</h3>
        <p>
          Create <code>.env.local</code> from <code>.env.example</code> with{" "}
          <code>NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN</code> and{" "}
          <code>NEXT_PUBLIC_SHOPIFY_STOREFRONT_API_TOKEN</code> to load your
          live Shopify catalog &amp; VasyERP inventory.
        </p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="empty-state">
        <h3>No matches found</h3>
        <p>Try clearing your filters or searching another keyword.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="product-grid" data-testid="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {pageInfo.hasNextPage && (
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
