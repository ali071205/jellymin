"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  useStorefrontCart,
  useStorefrontUI,
} from "@/components/providers/ShopifyProviders";
import { formatMoney } from "@/lib/shopify/format";

export function CartDrawer() {
  const { isCartOpen, closeCart } = useStorefrontUI();
  const {
    isConfigured,
    status,
    lines,
    totalQuantity,
    subtotalAmount,
    checkoutUrl,
    linesUpdate,
    linesRemove,
  } = useStorefrontCart();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, closeCart]);

  const subtotalNum = subtotalAmount?.amount
    ? Number.parseFloat(subtotalAmount.amount)
    : 0;
  const currencyCode = subtotalAmount?.currencyCode ?? "INR";
  const freeShippingThreshold = 999;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          className="drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCart}
        >
          <motion.aside
            className="drawer"
            aria-label="Shopping Bag"
            data-testid="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="drawer-header">
              <h2>Your Bag ({totalQuantity})</h2>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close shopping bag"
              >
                <X />
              </button>
            </div>

            {!isConfigured && lines.length === 0 ? (
              <div className="drawer-empty">
                <ShoppingBag size={35} />
                <h3>Shopify Cart Ready</h3>
                <p>
                  Connect your Shopify Storefront API credentials in{" "}
                  <code>.env.local</code> to enable live bag &amp; Shopify
                  Checkout, or preview items from the catalog.
                </p>
                <Link
                  href="/checkout-review"
                  onClick={closeCart}
                  className="text-button"
                  style={{ marginTop: 12, display: "inline-flex" }}
                >
                  Review Checkout &amp; Policies <ArrowRight size={14} />
                </Link>
              </div>
            ) : lines.length === 0 ? (
              <div className="drawer-empty">
                <ShoppingBag size={35} />
                <h3>Your bag is empty</h3>
                <p>Pick an outfit your little star will love.</p>
              </div>
            ) : (
              <>
                <div className="bag-shipping-meter">
                  <p>
                    {subtotalNum >= freeShippingThreshold
                      ? "Free standard delivery unlocked!"
                      : `Add ${formatMoney({
                          amount: String(
                            Math.max(0, freeShippingThreshold - subtotalNum),
                          ),
                          currencyCode,
                        })} more for Free Delivery`}
                  </p>
                  <div className="bag-progress-track">
                    <span
                      style={{
                        width: `${Math.min(100, (subtotalNum / freeShippingThreshold) * 100)}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="drawer-items">
                  {lines.map((line) => {
                    const id = line.id ?? "";
                    const merchandise = line.merchandise;
                    const title = merchandise?.product?.title ?? "Product";
                    const handle = merchandise?.product?.handle ?? "";
                    const variantTitle =
                      merchandise?.title &&
                      merchandise.title !== "Default Title"
                        ? merchandise.title
                        : null;
                    const imageUrl = merchandise?.image?.url ?? "";
                    const quantity = line.quantity ?? 1;
                    const lineTotal = line.cost?.totalAmount;

                    return (
                      <div className="drawer-item" key={id}>
                        {imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={imageUrl} alt={title} loading="lazy" />
                        ) : (
                          <div className="image-fallback">
                            <span>JELLYMIN</span>
                          </div>
                        )}
                        <div className="drawer-item-info">
                          <h3>
                            <Link
                              href={handle ? `/products/${handle}` : "/"}
                              onClick={closeCart}
                            >
                              {title}
                            </Link>
                          </h3>
                          {variantTitle && (
                            <p className="bag-item-pills">
                              <span>{variantTitle}</span>
                            </p>
                          )}
                          <div className="bag-item-bottom">
                            <div className="qty-control">
                              <button
                                type="button"
                                disabled={status === "updating" || !id}
                                onClick={() =>
                                  id &&
                                  (quantity > 1
                                    ? linesUpdate([
                                        { id, quantity: quantity - 1 },
                                      ])
                                    : linesRemove([id]))
                                }
                                aria-label="Decrease quantity"
                              >
                                <Minus size={13} />
                              </button>
                              <span>{quantity}</span>
                              <button
                                type="button"
                                disabled={status === "updating" || !id}
                                onClick={() =>
                                  id &&
                                  linesUpdate([{ id, quantity: quantity + 1 }])
                                }
                                aria-label="Increase quantity"
                              >
                                <Plus size={13} />
                              </button>
                            </div>
                            {lineTotal?.amount && (
                              <strong className="bag-line-price">
                                {formatMoney({
                                  amount: lineTotal.amount,
                                  currencyCode:
                                    lineTotal.currencyCode ?? currencyCode,
                                })}
                              </strong>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="remove-item"
                          onClick={() => id && linesRemove([id])}
                          aria-label={`Remove ${title}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="drawer-total">
                  <div className="drawer-breakdown">
                    <div>
                      <span>Items Subtotal</span>
                      <span>
                        {subtotalAmount?.amount
                          ? formatMoney({
                              amount: subtotalAmount.amount,
                              currencyCode,
                            })
                          : "Calculated at checkout"}
                      </span>
                    </div>
                    <div>
                      <span>Delivery</span>
                      <span>
                        {subtotalNum >= freeShippingThreshold
                          ? "FREE"
                          : "Calculated at checkout"}
                      </span>
                    </div>
                  </div>
                  <div className="drawer-grand-total">
                    <span>Estimated Total</span>
                    <strong>
                      {subtotalAmount?.amount
                        ? formatMoney({
                            amount: subtotalAmount.amount,
                            currencyCode,
                          })
                        : "—"}
                    </strong>
                  </div>
                  <Link
                    href="/checkout-review"
                    onClick={closeCart}
                    className="primary-button"
                    style={{ textDecoration: "none", width: "100%" }}
                    data-testid="review-checkout-link"
                  >
                    Review &amp; Checkout <ArrowRight size={15} />
                  </Link>
                  {!checkoutUrl && (
                    <p
                      style={{
                        fontSize: "0.78rem",
                        textAlign: "center",
                        opacity: 0.75,
                        marginTop: 8,
                      }}
                    >
                      Preview bag — live payment redirects to Shopify Checkout
                      once live products &amp; credentials are active.
                    </p>
                  )}
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
