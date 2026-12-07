"use client";

import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { motion } from "motion/react";
import {
  useStorefrontCart,
  useStorefrontUI,
} from "@/components/providers/ShopifyProviders";
import { formatMoney } from "@/lib/shopify/format";
import type { Product } from "@/lib/shopify/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isConfigured, linesAdd, status } = useStorefrontCart();
  const { isWishlisted, toggleWishlist } = useStorefrontUI();
  const wished = isWishlisted(product.id);

  const firstAvailableVariant =
    product.variants.nodes.find((v) => v.availableForSale) ??
    product.variants.nodes[0];

  const price = product.priceRange.minVariantPrice;
  const compareAt = product.compareAtPriceRange.minVariantPrice;
  const priceNum = Number.parseFloat(price.amount);
  const compareAtNum = compareAt ? Number.parseFloat(compareAt.amount) : 0;
  const hasDiscount = compareAtNum > priceNum;
  const discountPct = hasDiscount
    ? Math.round((1 - priceNum / compareAtNum) * 100)
    : 0;

  const handleQuickAdd = () => {
    if (!isConfigured || !firstAvailableVariant?.id) return;
    linesAdd([{ merchandiseId: firstAvailableVariant.id, quantity: 1 }]);
  };

  return (
    <article className="product-card">
      <Link
        href={`/products/${product.handle}`}
        className="product-image-button"
        aria-label={`View ${product.title}`}
      >
        <div className="product-image">
          {product.featuredImage?.url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.featuredImage.url}
              alt={product.featuredImage.altText ?? product.title}
              loading="lazy"
            />
          ) : (
            <div className="image-fallback">
              <span>JELLYMIN</span>
              <strong>{product.title}</strong>
            </div>
          )}
          {!product.availableForSale && (
            <span className="product-badge">SOLD OUT</span>
          )}
        </div>
      </Link>

      <motion.button
        type="button"
        className={`wishlist-button ${wished ? "is-wished" : ""}`}
        onClick={() => toggleWishlist(product)}
        whileTap={{ scale: 0.88 }}
        aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
      >
        <Heart size={16} fill={wished ? "currentColor" : "none"} />
      </motion.button>

      <Link href={`/products/${product.handle}`} className="product-info">
        <p className="product-meta">
          {product.productType || "Apparel"}
          {product.vendor ? ` · ${product.vendor}` : ""}
        </p>
        <h3>{product.title}</h3>
        <div className="product-price">
          <strong>{formatMoney(price)}</strong>
          {hasDiscount && <del>{formatMoney(compareAt)}</del>}
          {hasDiscount && discountPct > 0 && <span>{discountPct}% OFF</span>}
        </div>
      </Link>

      <motion.button
        type="button"
        className="quick-add"
        whileTap={{ scale: 0.94 }}
        disabled={
          !product.availableForSale ||
          !firstAvailableVariant?.id ||
          status === "updating"
        }
        onClick={handleQuickAdd}
      >
        <Plus size={14} /> Add
      </motion.button>
    </article>
  );
}
