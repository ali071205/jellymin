"use client";

import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import {
  CATEGORY_FILTERS,
  DATE_SORT_LABELS,
  DISCOVERY_TABS,
  GENDER_CATEGORY_GROUPS,
  GENDER_OPTIONS,
  PRICE_SORT_LABELS,
  filterAndSortProducts,
  type DateSortOption,
  type GenderOption,
  type PriceSortOption,
} from "@/lib/shopify/storefront-filters";
import { ActiveFiltersBar, type ActiveFilterChip } from "./ActiveFiltersBar";
import { FilterMenuButton } from "./FilterMenuButton";
import { HeroCarousel } from "./HeroCarousel";
import { ProductGridClient } from "./ProductGridClient";
import type { PageInfo, Product } from "@/lib/shopify/types";

interface HomeStorefrontClientProps {
  initialProducts: Product[];
  initialPageInfo: PageInfo;
  isConfigured: boolean;
}

export function HomeStorefrontClient({
  initialProducts,
  initialPageInfo,
  isConfigured,
}: HomeStorefrontClientProps) {
  const [gender, setGender] = useState<GenderOption>("boys");
  const [discovery, setDiscovery] = useState("All");
  const [category, setCategory] = useState("All");
  const [ageGroup, setAgeGroup] = useState("All");
  const [priceSort, setPriceSort] = useState<PriceSortOption>("none");
  const [dateSort, setDateSort] = useState<DateSortOption>("featured");

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(initialProducts, {
        gender,
        discovery,
        category,
        ageGroup,
        priceSort,
        dateSort,
      }),
    [initialProducts, gender, discovery, category, ageGroup, priceSort, dateSort],
  );

  const previewTransform = useCallback(
    (previewProducts: Product[]) =>
      filterAndSortProducts(previewProducts, {
        gender,
        discovery,
        category,
        ageGroup,
        priceSort,
        dateSort,
      }),
    [gender, discovery, category, ageGroup, priceSort, dateSort],
  );

  const activeCategoryGroup = GENDER_CATEGORY_GROUPS[gender];

  const activeFilters: ActiveFilterChip[] = [];
  if (discovery !== "All") {
    activeFilters.push({
      id: "discovery",
      label: discovery,
      onRemove: () => setDiscovery("All"),
    });
  }
  if (category !== "All") {
    activeFilters.push({
      id: "category",
      label: category,
      onRemove: () => setCategory("All"),
    });
  }
  if (ageGroup !== "All") {
    activeFilters.push({
      id: "age",
      label: `Age: ${ageGroup}`,
      onRemove: () => setAgeGroup("All"),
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
    setDiscovery("All");
    setCategory("All");
    setAgeGroup("All");
    setPriceSort("none");
    setDateSort("featured");
  };

  return (
    <>
      <HeroCarousel />

      <section className="section-wrap" id="categories">
        <div className="section-heading">
          <h2>Shop by Category</h2>
          <div
            className="gender-segmented"
            role="group"
            aria-label="Gender filter"
            data-testid="category-gender-switch"
          >
            {GENDER_OPTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={gender === item.id}
                className={gender === item.id ? "seg-btn active" : "seg-btn"}
                onClick={() => {
                  setGender(item.id);
                  setCategory("All");
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className="category-subblock"
          data-testid={`category-group-${activeCategoryGroup.gender}`}
        >
          <div className="category-subhead">
            <h3>{activeCategoryGroup.heading}</h3>
            <Link href={activeCategoryGroup.href} className="category-sublink">
              {activeCategoryGroup.linkLabel} →
            </Link>
          </div>
          <div className="category-grid">
            {activeCategoryGroup.items.map((item) => (
              <Link
                href={`/collections/${activeCategoryGroup.gender}?category=${encodeURIComponent(item.filter)}`}
                className="category-card"
                key={`${activeCategoryGroup.gender}-${item.title}`}
                style={{ textDecoration: "none" }}
              >
                <div className="category-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={`${activeCategoryGroup.gender === "boys" ? "Boys" : "Girls"} ${item.title}`}
                    loading="lazy"
                  />
                </div>
                <div className="category-label">
                  <h3>{item.title}</h3>
                  <span>{item.subtitle}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap product-section" id="products">
        <div className="section-heading">
          <h2>{gender === "boys" ? "Boys Collection" : "Girls Collection"}</h2>
          {isConfigured && <span>{filteredProducts.length} styles</span>}
        </div>

        <div className="product-toolbar">
          <div className="product-toolbar-top" id="ages">
            <div className="discovery-tabs" role="tablist" aria-label="Collections">
              {DISCOVERY_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={discovery === tab}
                  className={discovery === tab ? "disc-tab active" : "disc-tab"}
                  onClick={() => setDiscovery(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            <FilterMenuButton
              ageGroup={ageGroup}
              onAgeChange={setAgeGroup}
              priceSort={priceSort}
              onPriceSortChange={setPriceSort}
              dateSort={dateSort}
              onDateSortChange={setDateSort}
            />
          </div>

          <div className="filter-list">
            {CATEGORY_FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                className={category === item ? "filter active" : "filter"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <ActiveFiltersBar filters={activeFilters} onClearAll={clearAllFilters} />

        <ProductGridClient
          key={`${gender}-${discovery}-${category}-${ageGroup}-${priceSort}-${dateSort}`}
          initialProducts={filteredProducts}
          initialPageInfo={initialPageInfo}
          isConfigured={isConfigured}
          sortKey="BEST_SELLING"
          previewTransform={previewTransform}
        />
      </section>
    </>
  );
}
