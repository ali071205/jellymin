"use client";

import { useState, useTransition } from "react";
import { Eye, Loader2, Store } from "lucide-react";
import {
  fetchMoreCollectionProductsAction,
  fetchMoreProductsAction,
} from "@/app/actions/shopify";
import { PREVIEW_PRODUCTS } from "@/lib/shopify/preview";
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
  previewTransform?: (products: Product[]) => Product[];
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
  previewTransform,
}: ProductGridClientProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [pageInfo, setPageInfo] = useState<PageInfo>(initialPageInfo);
  const [showPreview, setShowPreview] = useState(false);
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

  if (!isConfigured && !showPreview) {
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
        <button
          type="button"
          className="primary-button"
          style={{ width: "auto", margin: "0 auto" }}
          onClick={() => setShowPreview(true)}
        >
          <Eye size={15} /> Preview Inner UI (Sample Layout)
        </button>
      </div>
    );
  }

  const displayedProducts =
    !isConfigured && showPreview
      ? previewTransform
        ? previewTransform(PREVIEW_PRODUCTS)
        : PREVIEW_PRODUCTS
      : products;

  if (displayedProducts.length === 0) {
    return (
      <div className="empty-state">
        <h3>No matches found</h3>
        <p>Try clearing your filters or searching another keyword.</p>
      </div>
    );
  }

  return (
    <div>
      {!isConfigured && showPreview && (
        <div className="active-filter-row" style={{ marginBottom: 16 }}>
          <span>UI Preview Mode (Sample Layout — Not Live Inventory)</span>
          <button type="button" onClick={() => setShowPreview(false)}>
            Hide Preview
          </button>
        </div>
      )}
      <div className="product-grid" data-testid="product-grid">
        {displayedProducts.map((product) => (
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
