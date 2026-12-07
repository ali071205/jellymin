"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { HeroCarousel } from "./HeroCarousel";
import { ProductGridClient } from "./ProductGridClient";
import { PREVIEW_PRODUCTS } from "@/lib/shopify/preview";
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
  const [sortOpen, setSortOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const sortRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const jumpToProducts = () => {
    window.requestAnimationFrame(() => {
      document
        .getElementById("products")
        ?.scrollIntoView({ behavior: "smooth" });
    });
  };

  const filteredProducts = useMemo(() => {
    let result = isConfigured ? initialProducts : PREVIEW_PRODUCTS;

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
  }, [isConfigured, initialProducts, gender, discovery, category, ageGroup, sort]);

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

      <section className="section-wrap age-section" id="ages">
        <div className="section-heading">
          <h2>Shop by Age</h2>
          <span>Tailored fits</span>
        </div>
        <div className="age-grid">
          {AGE_GROUPS.map((group) => {
            const active = ageGroup === group.id;
            return (
              <button
                type="button"
                key={group.id}
                className={active ? "age-card active" : "age-card"}
                onClick={() => {
                  setAgeGroup(active ? "All" : group.id);
                  jumpToProducts();
                }}
              >
                <strong>{group.label}</strong>
                <span>{group.subtitle}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="section-wrap product-section" id="products">
        <div className="section-heading">
          <h2>
            {gender === "all"
              ? "Boys & Girls Collection"
              : `${gender === "boys" ? "Boys" : "Girls"} Collection`}
          </h2>
          <span>{filteredProducts.length} styles</span>
        </div>

        {!isConfigured && !bannerDismissed && (
          <div
            className="active-filter-row"
            data-testid="shopify-setup-banner"
            style={{ marginBottom: 14 }}
          >
            <span>
              Preview Mode — Connect <code>.env.local</code> for live Shopify
              &amp; VasyERP inventory
            </span>
            <button type="button" onClick={() => setBannerDismissed(true)}>
              Dismiss <X size={13} />
            </button>
          </div>
        )}

        {!isConfigured && !bannerDismissed && (
          <div
            className="active-filter-row"
            data-testid="shopify-setup-banner"
            style={{ marginBottom: 14 }}
          >
            <span>
              Preview Mode — Connect <code>.env.local</code> for live Shopify
              &amp; VasyERP inventory
            </span>
            <button type="button" onClick={() => setBannerDismissed(true)}>
              Dismiss <X size={13} />
            </button>
          </div>
        )}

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

          <div className="sort-dropdown" ref={sortRef}>
            <button
              type="button"
              className={sortOpen ? "sort-trigger open" : "sort-trigger"}
              onClick={() => setSortOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={sortOpen}
            >
              <SlidersHorizontal size={14} />
              <span>
                {sort === "low"
                  ? "Price: Low to high"
                  : sort === "high"
                    ? "Price: High to low"
                    : "Featured"}
              </span>
              <ChevronDown size={14} className="sort-chevron" />
            </button>
            <AnimatePresence>
              {sortOpen && (
                <motion.div
                  className="sort-menu"
                  role="listbox"
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                >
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
                      role="option"
                      aria-selected={sort === opt.value}
                      className={
                        sort === opt.value
                          ? "sort-option active"
                          : "sort-option"
                      }
                      onClick={() => {
                        setSort(opt.value);
                        setSortOpen(false);
                      }}
                    >
                      <span>{opt.label}</span>
                      {sort === opt.value && <CheckCircle2 size={14} />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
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
          isConfigured={true}
          sortKey="BEST_SELLING"
        />
      </section>
    </>
  );
}
