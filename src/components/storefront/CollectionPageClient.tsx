"use client";

import { useCallback, useMemo, useState } from "react";
import {
  DATE_SORT_LABELS,
  PRICE_SORT_LABELS,
  filterAndSortProducts,
  type DateSortOption,
  type PriceSortOption,
} from "@/lib/shopify/storefront-filters";
import { ActiveFiltersBar, type ActiveFilterChip } from "./ActiveFiltersBar";
import { FilterMenuButton } from "./FilterMenuButton";
import { ProductGridClient } from "./ProductGridClient";
import type { CollectionSortKey, PageInfo, Product } from "@/lib/shopify/types";

interface CollectionPageClientProps {
  collectionHandle: string;
  displayTitle: string;
  categoryFilter?: string;
  initialProducts: Product[];
  initialPageInfo: PageInfo;
  isConfigured: boolean;
  initialPriceSort: PriceSortOption;
  initialDateSort: DateSortOption;
  sortKey: CollectionSortKey;
  reverse: boolean;
}

export function CollectionPageClient({
  collectionHandle,
  displayTitle,
  categoryFilter,
  initialProducts,
  initialPageInfo,
  isConfigured,
  initialPriceSort,
  initialDateSort,
  sortKey,
  reverse,
}: CollectionPageClientProps) {
  const [ageGroup, setAgeGroup] = useState("All");
  const [priceSort, setPriceSort] = useState<PriceSortOption>(initialPriceSort);
  const [dateSort, setDateSort] = useState<DateSortOption>(initialDateSort);
  const [localCategory, setLocalCategory] = useState("All");

  const effectiveCategory = categoryFilter ?? localCategory;
  const normalizedHandle = collectionHandle.toLowerCase();
  const genderFromHandle =
    normalizedHandle === "boys" || normalizedHandle === "girls"
      ? normalizedHandle
      : undefined;

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(initialProducts, {
        gender: genderFromHandle,
        category: effectiveCategory,
        ageGroup,
        priceSort,
        dateSort,
      }),
    [
      initialProducts,
      genderFromHandle,
      effectiveCategory,
      ageGroup,
      priceSort,
      dateSort,
    ],
  );

  const previewTransform = useCallback(
    (previewProducts: Product[]) =>
      filterAndSortProducts(previewProducts, {
        gender:
          genderFromHandle ??
          (normalizedHandle === "frontpage" || normalizedHandle === "all"
            ? undefined
            : normalizedHandle),
        category: effectiveCategory,
        ageGroup,
        priceSort,
        dateSort,
      }),
    [
      genderFromHandle,
      normalizedHandle,
      effectiveCategory,
      ageGroup,
      priceSort,
      dateSort,
    ],
  );

  const activeFilters: ActiveFilterChip[] = [];
  if (ageGroup !== "All") {
    activeFilters.push({
      id: "age",
      label: `Age: ${ageGroup}`,
      onRemove: () => setAgeGroup("All"),
    });
  }
  if (!categoryFilter && localCategory !== "All") {
    activeFilters.push({
      id: "category",
      label: `Category: ${localCategory}`,
      onRemove: () => setLocalCategory("All"),
    });
  }
  if (priceSort !== "none") {
    activeFilters.push({
      id: "price",
      label: PRICE_SORT_LABELS[priceSort],
      onRemove: () => setPriceSort("none"),
    });
  }
  if (dateSort !== "featured") {
    activeFilters.push({
      id: "order",
      label: DATE_SORT_LABELS[dateSort],
      onRemove: () => setDateSort("featured"),
    });
  }

  const clearAllFilters = () => {
    setAgeGroup("All");
    setPriceSort("none");
    setDateSort("featured");
    if (!categoryFilter) setLocalCategory("All");
  };

  const headingTitle = categoryFilter
    ? `${displayTitle} — ${categoryFilter}`
    : `${displayTitle} Collection`;

  return (
    <>
      <div className="section-heading">
        <h2>{headingTitle}</h2>
        <FilterMenuButton
          ageGroup={ageGroup}
          onAgeChange={setAgeGroup}
          priceSort={priceSort}
          onPriceSortChange={setPriceSort}
          dateSort={dateSort}
          onDateSortChange={setDateSort}
          category={categoryFilter ? undefined : localCategory}
          onCategoryChange={categoryFilter ? undefined : setLocalCategory}
        />
      </div>

      <ActiveFiltersBar filters={activeFilters} onClearAll={clearAllFilters} />

      <ProductGridClient
        key={`${collectionHandle}-${effectiveCategory}-${ageGroup}-${priceSort}-${dateSort}`}
        initialProducts={filteredProducts}
        initialPageInfo={initialPageInfo}
        isConfigured={isConfigured}
        collectionHandle={collectionHandle}
        sortKey={sortKey}
        reverse={reverse}
        previewTransform={previewTransform}
      />
    </>
  );
}
