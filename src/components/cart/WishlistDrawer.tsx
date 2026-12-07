"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Heart, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useStorefrontUI } from "@/components/providers/ShopifyProviders";
import { formatMoney } from "@/lib/shopify/format";

export function WishlistDrawer() {
  const { isWishlistOpen, closeWishlist, wishlist, toggleWishlist } =
    useStorefrontUI();

  useEffect(() => {
    if (!isWishlistOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeWishlist();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isWishlistOpen, closeWishlist]);

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <motion.div
          className="drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeWishlist}
        >
          <motion.aside
            className="drawer"
            aria-label="Wishlist"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="drawer-header">
              <h2>Wishlist ({wishlist.length})</h2>
              <button
                type="button"
                onClick={closeWishlist}
                aria-label="Close wishlist"
              >
                <X />
              </button>
            </div>

            {wishlist.length === 0 ? (
              <div className="drawer-empty">
                <Heart size={35} />
                <h3>Your wishlist is empty</h3>
                <p>Save favourite outfits here.</p>
              </div>
            ) : (
              <div className="drawer-items">
                {wishlist.map((product) => (
                  <div className="drawer-item" key={product.id}>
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
                      </div>
                    )}
                    <div className="drawer-item-info">
                      <h3>{product.title}</h3>
                      <p>{formatMoney(product.priceRange.minVariantPrice)}</p>
                      <Link
                        href={`/products/${product.handle}`}
                        className="text-button"
                        onClick={closeWishlist}
                      >
                        View Product
                      </Link>
                    </div>
                    <button
                      type="button"
                      className="remove-item"
                      onClick={() => toggleWishlist(product)}
                      aria-label={`Remove ${product.title} from wishlist`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
