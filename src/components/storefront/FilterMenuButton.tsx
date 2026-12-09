"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ChevronDown, SlidersHorizontal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  AGE_GROUPS,
  CATEGORY_FILTERS,
  DATE_SORT_OPTIONS,
  PRICE_SORT_OPTIONS,
  type DateSortOption,
  type PriceSortOption,
} from "@/lib/shopify/storefront-filters";

interface FilterMenuButtonProps {
  ageGroup: string;
  onAgeChange: (age: string) => void;
  priceSort: PriceSortOption;
  onPriceSortChange: (sort: PriceSortOption) => void;
  dateSort: DateSortOption;
  onDateSortChange: (sort: DateSortOption) => void;
  category?: string;
  onCategoryChange?: (category: string) => void;
}

export function FilterMenuButton({
  ageGroup,
  onAgeChange,
  priceSort,
  onPriceSortChange,
  dateSort,
  onDateSortChange,
  category,
  onCategoryChange,
}: FilterMenuButtonProps) {
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        filterRef.current &&
        !filterRef.current.contains(event.target as Node)
      ) {
        setFilterOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const activeFilterCount =
    (ageGroup !== "All" ? 1 : 0) +
    (priceSort !== "none" ? 1 : 0) +
    (dateSort !== "featured" ? 1 : 0) +
    (onCategoryChange && category && category !== "All" ? 1 : 0);

  return (
    <div className="sort-dropdown" ref={filterRef}>
      <button
        type="button"
        className={[
          "sort-trigger",
          filterOpen ? "open" : "",
          activeFilterCount > 0 ? "has-active" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        onClick={() => setFilterOpen((prev) => !prev)}
        aria-haspopup="true"
        aria-expanded={filterOpen}
        aria-label="Filter by age, price, arrival order, and category"
        data-testid="filter-trigger"
      >
        <SlidersHorizontal size={14} />
        <span>Filter</span>
        {activeFilterCount > 0 && (
          <span className="filter-count-badge" data-testid="filter-count-badge">
            {activeFilterCount}
          </span>
        )}
        <ChevronDown size={14} className="sort-chevron" />
      </button>
      <AnimatePresence>
        {filterOpen && (
          <motion.div
            className="sort-menu filter-popover"
            role="region"
            aria-label="Filter and sort options"
            data-testid="filter-menu"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
          >
            <div className="filter-popover-header">
              <span>Age</span>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    className="filter-reset-btn"
                    onClick={() => {
                      onAgeChange("All");
                      onPriceSortChange("none");
                      onDateSortChange("featured");
                      onCategoryChange?.("All");
                    }}
                  >
                    Reset
                  </button>
                )}
                <button
                  type="button"
                  className="filter-reset-btn"
                  onClick={() => setFilterOpen(false)}
                >
                  Done
                </button>
              </div>
            </div>
            <div
              className="filter-age-grid"
              role="group"
              aria-label="Age filter"
            >
              <button
                type="button"
                aria-pressed={ageGroup === "All"}
                className={
                  ageGroup === "All"
                    ? "filter-age-chip filter-age-all active"
                    : "filter-age-chip filter-age-all"
                }
                onClick={() => onAgeChange("All")}
              >
                All Ages
              </button>
              {AGE_GROUPS.map((group) => {
                const active = ageGroup === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    aria-pressed={active}
                    className={
                      active ? "filter-age-chip active" : "filter-age-chip"
                    }
                    onClick={() => onAgeChange(active ? "All" : group.id)}
                  >
                    <strong>{group.label}</strong>
                    <small>{group.subtitle}</small>
                  </button>
                );
              })}
            </div>

            {onCategoryChange && (
              <>
                <div className="filter-popover-divider" />
                <div className="filter-popover-header">
                  <span>Category</span>
                </div>
                <div
                  className="filter-category-chips"
                  role="group"
                  aria-label="Category filter"
                >
                  {CATEGORY_FILTERS.map((item) => {
                    const active = (category ?? "All") === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={active}
                        className={
                          active
                            ? "filter-mini-chip active"
                            : "filter-mini-chip"
                        }
                        onClick={() =>
                          onCategoryChange(active ? "All" : item)
                        }
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            <div className="filter-popover-divider" />

            <div className="filter-popover-header">
              <span>Price</span>
            </div>
            <div role="group" aria-label="Price sort options">
              {PRICE_SORT_OPTIONS.map((opt) => {
                const active = priceSort === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    className={active ? "sort-option active" : "sort-option"}
                    onClick={() =>
                      onPriceSortChange(active ? "none" : opt.value)
                    }
                  >
                    <span>{opt.label}</span>
                    {active && <CheckCircle2 size={14} />}
                  </button>
                );
              })}
            </div>

            <div className="filter-popover-divider" />

            <div className="filter-popover-header">
              <span>Order</span>
            </div>
            <div role="group" aria-label="Arrival order options">
              {DATE_SORT_OPTIONS.map((opt) => {
                const active = dateSort === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    className={active ? "sort-option active" : "sort-option"}
                    onClick={() =>
                      onDateSortChange(active ? "featured" : opt.value)
                    }
                  >
                    <span>{opt.label}</span>
                    {active && <CheckCircle2 size={14} />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
