"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Ruler,
  Truck,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useStorefrontCart } from "@/components/providers/ShopifyProviders";
import { ProductCard } from "./ProductCard";
import { formatMoney } from "@/lib/shopify/format";
import type { Product } from "@/lib/shopify/types";

const COLOR_HEX_MAP: Record<string, string> = {
  Blue: "#2563EB",
  Black: "#111111",
  White: "#FFFFFF",
  Yellow: "#F2C938",
  Pink: "#EC4899",
  Green: "#16A34A",
  Red: "#DC2626",
  Grey: "#6B7280",
  Cream: "#F5F0E1",
  Olive: "#556B2F",
  Beige: "#D6C5A9",
  Navy: "#1E3A5F",
  Purple: "#7C3AED",
  Orange: "#EA580C",
  Brown: "#78350F",
};

const SIZE_GUIDE_ROWS = [
  { size: "XS", age: "2–4 Yrs", chest: '22"', length: '15.5"' },
  { size: "S", age: "5–7 Yrs", chest: '25"', length: '18"' },
  { size: "M", age: "8–10 Yrs", chest: '28"', length: '20.5"' },
  { size: "L", age: "11–12 Yrs", chest: '31"', length: '23"' },
  { size: "XL", age: "13–14 Yrs", chest: '34"', length: '25"' },
];

interface ProductDetailClientProps {
  product: Product;
  recommendedProducts?: Product[];
}

export function ProductDetailClient({
  product,
  recommendedProducts = [],
}: ProductDetailClientProps) {
  const { isConfigured, linesAdd, status } = useStorefrontCart();
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const images =
    product.images.nodes.length > 0
      ? product.images.nodes
      : product.featuredImage
        ? [product.featuredImage]
        : [];

  const [activeIndex, setActiveIndex] = useState(0);

  const initialOptions = useMemo(() => {
    const firstAvailable =
      product.variants.nodes.find((v) => v.availableForSale) ??
      product.variants.nodes[0];
    const map: Record<string, string> = {};
    for (const opt of firstAvailable?.selectedOptions ?? []) {
      map[opt.name] = opt.value;
    }
    return map;
  }, [product]);

  const [selectedOptions, setSelectedOptions] =
    useState<Record<string, string>>(initialOptions);

  const selectedVariant = useMemo(() => {
    return (
      product.variants.nodes.find((variant) =>
        variant.selectedOptions.every(
          (opt) => selectedOptions[opt.name] === opt.value,
        ),
      ) ?? product.variants.nodes[0]
    );
  }, [product.variants.nodes, selectedOptions]);

  const activeImage =
    images[activeIndex] ?? selectedVariant?.image ?? product.featuredImage;

  const price = selectedVariant?.price ?? product.priceRange.minVariantPrice;
  const compareAt = selectedVariant?.compareAtPrice;
  const priceNum = Number.parseFloat(price.amount);
  const compareAtNum = compareAt ? Number.parseFloat(compareAt.amount) : 0;
  const hasDiscount = compareAtNum > priceNum;
  const discountPct = hasDiscount
    ? Math.round((1 - priceNum / compareAtNum) * 100)
    : 0;

  const canAdd =
    isConfigured &&
    Boolean(selectedVariant?.id) &&
    Boolean(selectedVariant?.availableForSale);

  const handleAddToBag = () => {
    if (!canAdd || !selectedVariant?.id) return;
    linesAdd([{ merchandiseId: selectedVariant.id, quantity: 1 }]);
  };

  return (
    <main className="product-detail section-wrap">
      <Link href="/" className="text-button back-button">
        ← Back to Shop
      </Link>

      <div className="detail-grid">
        <div
          className="detail-gallery"
          tabIndex={images.length > 1 ? 0 : undefined}
          onKeyDown={(e) => {
            if (images.length <= 1) return;
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              setActiveIndex((prev) => (prev + 1) % images.length);
            }
          }}
        >
          <div className="detail-image">
            <AnimatePresence mode="wait">
              {activeImage?.url ? (
                <motion.img
                  key={activeImage.url}
                  src={activeImage.url}
                  alt={activeImage.altText ?? product.title}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                />
              ) : (
                <div className="image-fallback">
                  <span>JELLYMIN</span>
                  <strong>{product.title}</strong>
                </div>
              )}
            </AnimatePresence>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="detail-arrow left"
                  onClick={() =>
                    setActiveIndex(
                      (prev) => (prev - 1 + images.length) % images.length,
                    )
                  }
                  aria-label="Previous pose"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="detail-arrow right"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % images.length)
                  }
                  aria-label="Next pose"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div
              className="detail-thumbs"
              role="group"
              aria-label="Product pose previews"
            >
              {images.map((img, idx) => (
                <button
                  key={img.id ?? img.url}
                  type="button"
                  className={
                    activeIndex === idx ? "detail-thumb active" : "detail-thumb"
                  }
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View pose ${idx + 1}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.url}
                    alt={img.altText ?? `${product.title} pose ${idx + 1}`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-copy">
          <h1>{product.title}</h1>
          <p className="detail-meta">
            {product.productType || "Apparel"}
            {product.vendor ? ` · ${product.vendor}` : ""}
            {selectedVariant?.sku ? ` · SKU: ${selectedVariant.sku}` : ""}
          </p>

          <div className="product-price detail-price">
            <strong>{formatMoney(price)}</strong>
            {hasDiscount && <del>{formatMoney(compareAt)}</del>}
            {hasDiscount && discountPct > 0 && <span>{discountPct}% OFF</span>}
          </div>

          {product.descriptionHtml ? (
            <div
              className="detail-description"
              dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
            />
          ) : (
            <p className="detail-description">
              Soft, breathable everyday wear designed for active kids and
              worry-free comfort for parents.
            </p>
          )}

          {product.options
            .filter(
              (opt) =>
                !(opt.values.length === 1 && opt.values[0] === "Default Title"),
            )
            .map((option) => {
              const isColor = option.name.toLowerCase() === "color";
              const isSize = option.name.toLowerCase() === "size";

              if (isColor) {
                return (
                  <div key={option.id}>
                    <p className="size-label">
                      Select Color: <span>{selectedOptions[option.name]}</span>
                    </p>
                    <div
                      className="color-options"
                      role="radiogroup"
                      aria-label="Select color"
                    >
                      {option.values.map((colorName) => {
                        const swatch = COLOR_HEX_MAP[colorName] || "#111111";
                        return (
                          <button
                            key={colorName}
                            type="button"
                            className={
                              selectedOptions[option.name] === colorName
                                ? "color-swatch selected"
                                : "color-swatch"
                            }
                            style={{ background: swatch }}
                            onClick={() =>
                              setSelectedOptions((prev) => ({
                                ...prev,
                                [option.name]: colorName,
                              }))
                            }
                            aria-label={`Color ${colorName}`}
                            title={colorName}
                          />
                        );
                      })}
                    </div>
                  </div>
                );
              }

              return (
                <div key={option.id}>
                  <div className="size-header">
                    <p className="size-label">Select {option.name}</p>
                    {isSize && (
                      <button
                        type="button"
                        className="size-guide-trigger"
                        onClick={() => setSizeGuideOpen(true)}
                      >
                        <Ruler size={14} /> Size Guide
                      </button>
                    )}
                  </div>
                  <div className="size-options">
                    {option.values.map((val) => (
                      <button
                        key={val}
                        type="button"
                        className={
                          selectedOptions[option.name] === val ? "selected" : ""
                        }
                        onClick={() =>
                          setSelectedOptions((prev) => ({
                            ...prev,
                            [option.name]: val,
                          }))
                        }
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}

          <motion.button
            type="button"
            className="primary-button detail-add"
            disabled={!canAdd || status === "updating"}
            onClick={handleAddToBag}
            whileTap={{ scale: 0.97 }}
          >
            {selectedVariant?.availableForSale
              ? `Add to Bag — ${formatMoney(price)}`
              : "Out of Stock"}
          </motion.button>

          <div className="detail-perks">
            <p>
              <CheckCircle2 size={14} /> 100% soft breathable cotton blend
            </p>
            <p>
              <RotateCcw size={14} /> Easy 7-day exchanges &amp; returns
            </p>
            <p>
              <Truck size={14} /> Free shipping above ₹999
            </p>
          </div>
        </div>
      </div>

      {recommendedProducts.length > 0 && (
        <section
          className="product-section"
          aria-label="You May Also Like"
          style={{ marginTop: "48px" }}
        >
          <div className="section-heading">
            <h2>You May Also Like</h2>
            <span>{recommendedProducts.length} styles</span>
          </div>
          <div className="product-grid">
            {recommendedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      <AnimatePresence>
        {sizeGuideOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSizeGuideOpen(false)}
          >
            <motion.div
              className="size-guide-modal"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="drawer-header">
                <h2>Kids Size Guide</h2>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(false)}
                  aria-label="Close size guide"
                >
                  <X size={20} />
                </button>
              </div>
              <p className="size-guide-note">
                Measurements are garment dimensions in inches. For a relaxed fit,
                pick one size up.
              </p>
              <table className="size-table">
                <thead>
                  <tr>
                    <th>Size</th>
                    <th>Age</th>
                    <th>Chest</th>
                    <th>Length</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZE_GUIDE_ROWS.map((row) => (
                    <tr key={row.size}>
                      <td>{row.size}</td>
                      <td>{row.age}</td>
                      <td>{row.chest}</td>
                      <td>{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
