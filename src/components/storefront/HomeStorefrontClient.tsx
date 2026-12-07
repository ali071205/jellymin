"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { HeroCarousel } from "./HeroCarousel";
import { ProductGridClient } from "./ProductGridClient";
import type { PageInfo, Product } from "@/lib/shopify/types";

const DISCOVERY_TABS = [
  "All",
  "New Arrivals",
  "Bestsellers",
  "Trending",
  "Everyday Essentials",
];

const CATEGORIES = [
  {
    title: "Graphic Tees",
    subtitle: "EXPRESS YOUR STYLE",
    image: encodeURI("/images/WhatsApp Image 2026-11-21 at 3.50.49 PM.jpeg"),
    filter: "T-Shirts",
  },
  {
    title: "Casual Shirts",
    subtitle: "EVERYDAY STYLE",
    image: encodeURI("/images/WhatsApp Image 2026-11-21 at 3.55.34 PM.jpeg"),
    filter: "Shirts",
  },
  {
    title: "Hoodies",
    subtitle: "COMFORT MEETS STYLE",
    image: encodeURI("/images/WhatsApp Image 2026-11-21 at 3.55.35 PM.jpeg"),
    filter: "Hoodies",
  },
  {
    title: "Sneakers",
    subtitle: "STEP INTO STYLE",
    image: encodeURI("/images/WhatsApp Image 2026-11-21 at 3.55.35 PM (3).jpeg"),
    filter: "Footwear",
  },
];

const AGE_GROUPS = [
  { id: "2-4 Yrs", label: "2–4 Years", subtitle: "Toddlers" },
  { id: "5-7 Yrs", label: "5–7 Years", subtitle: "Little Kids" },
  { id: "8-10 Yrs", label: "8–10 Years", subtitle: "Juniors" },
  { id: "11-14 Yrs", label: "11–14 Years", subtitle: "Pre-Teens" },
];

const CATEGORY_FILTERS = [
  "All",
  "T-Shirts",
  "Shirts",
  "Hoodies",
  "Jackets",
  "Bottomwear",
  "Footwear",
  "Accessories",
];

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
  const [gender, setGender] = useState<"all" | "boys" | "girls">("all");
  const [discovery, setDiscovery] = useState("All");
  const [category, setCategory] = useState("All");
  const [ageGroup, setAgeGroup] = useState("All");
  const [sort, setSort] = useState<"featured" | "low" | "high">("featured");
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
    (ageGroup !== "All" ? 1 : 0) + (sort !== "featured" ? 1 : 0);

  const jumpToProducts = () => {
    window.requestAnimationFrame(() => {
      document
        .getElementById("products")
        ?.scrollIntoView({ behavior: "smooth" });
    });
  };

  const filteredProducts = useMemo(() => {
    let result = initialProducts;

    if (gender !== "all") {
      result = result.filter((p) =>
        p.tags.some((t) => t.toLowerCase() === gender),
      );
    }
    if (discovery !== "All") {
      const target = discovery.toLowerCase();
      result = result.filter((p) =>
        p.tags.some((t) => t.toLowerCase() === target),
      );
    }
    if (category !== "All") {
      const target = category.toLowerCase();
      result = result.filter(
        (p) =>
          p.productType.toLowerCase() === target ||
          p.tags.some((t) => t.toLowerCase() === target),
      );
    }
    if (ageGroup !== "All") {
      const target = ageGroup.toLowerCase();
      result = result.filter((p) =>
        p.tags.some((t) => t.toLowerCase() === target),
      );
    }

    if (sort === "low") {
      result = [...result].sort(
        (a, b) =>
          Number.parseFloat(a.priceRange.minVariantPrice.amount) -
          Number.parseFloat(b.priceRange.minVariantPrice.amount),
      );
    } else if (sort === "high") {
      result = [...result].sort(
        (a, b) =>
          Number.parseFloat(b.priceRange.minVariantPrice.amount) -
          Number.parseFloat(a.priceRange.minVariantPrice.amount),
      );
    }

    return result;
  }, [initialProducts, gender, discovery, category, ageGroup, sort]);

  return (
    <>
      <HeroCarousel />

      <section className="section-wrap" id="categories">
        <div className="section-heading">
          <h2>Shop by Category</h2>
          <span>4 collections</span>
        </div>
        <div className="category-grid">
          {CATEGORIES.map((item) => (
            <button
              type="button"
              className="category-card"
              key={item.title}
              onClick={() => {
                setCategory(item.filter);
                jumpToProducts();
              }}
            >
              <div className="category-thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
              <div className="category-label">
                <h3>{item.title}</h3>
                <span>{item.subtitle}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="section-wrap product-section" id="products">
        <div className="section-heading">
          <h2>
            {gender === "all"
              ? "Boys & Girls Collection"
              : `${gender === "boys" ? "Boys" : "Girls"} Collection`}
          </h2>
          <span>
            {isConfigured ? `${filteredProducts.length} styles` : "Shopify Live"}
          </span>
        </div>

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

        <div className="product-toolbar">
          <div className="product-toolbar-top" id="ages">
            <div
              className="gender-segmented"
              role="group"
              aria-label="Gender filter"
            >
              {(
                [
                  { id: "all", label: "All" },
                  { id: "boys", label: "Boys" },
                  { id: "girls", label: "Girls" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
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
                aria-label="Filter by age and sort"
                data-testid="filter-trigger"
              >
                <SlidersHorizontal size={14} />
                <span>Filter</span>
                {activeFilterCount > 0 && (
                  <span className="filter-count-badge">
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
                      {activeFilterCount > 0 && (
                        <button
                          type="button"
                          className="filter-reset-btn"
                          onClick={() => {
                            setAgeGroup("All");
                            setSort("featured");
                          }}
                        >
                          Reset
                        </button>
                      )}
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
                        onClick={() => setAgeGroup("All")}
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
                              active
                                ? "filter-age-chip active"
                                : "filter-age-chip"
                            }
                            onClick={() =>
                              setAgeGroup(active ? "All" : group.id)
                            }
                          >
                            <strong>{group.label}</strong>
                            <small>{group.subtitle}</small>
                          </button>
                        );
                      })}
                    </div>

                    <div className="filter-popover-divider" />

                    <div className="filter-popover-header">
                      <span>Sort by</span>
                    </div>
                    <div role="group" aria-label="Sort options">
                      {(
                        [
                          { value: "featured", label: "Featured" },
                          { value: "low", label: "Price: Low to high" },
                          { value: "high", label: "Price: High to low" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={sort === opt.value}
                          className={
                            sort === opt.value
                              ? "sort-option active"
                              : "sort-option"
                          }
                          onClick={() => {
                            setSort(opt.value);
                            setFilterOpen(false);
                          }}
                        >
                          <span>{opt.label}</span>
                          {sort === opt.value && <CheckCircle2 size={14} />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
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

        {ageGroup !== "All" && (
          <div className="active-filter-row">
            <span>Age: {ageGroup}</span>
            <button type="button" onClick={() => setAgeGroup("All")}>
              Clear age <X size={13} />
            </button>
          </div>
        )}

        <ProductGridClient
          key={`${gender}-${discovery}-${category}-${ageGroup}-${sort}`}
          initialProducts={filteredProducts}
          initialPageInfo={initialPageInfo}
          isConfigured={isConfigured}
          sortKey="BEST_SELLING"
        />
      </section>
    </>
  );
}
