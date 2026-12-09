"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Lock,
  ShieldAlert,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useStorefrontCart } from "@/components/providers/ShopifyProviders";
import { formatMoney } from "@/lib/shopify/format";

export function CheckoutReviewClient() {
  const { isConfigured, lines, totalQuantity, subtotalAmount, checkoutUrl } =
    useStorefrontCart();
  const [policyAccepted, setPolicyAccepted] = useState(false);

  const subtotalNum = subtotalAmount?.amount
    ? Number.parseFloat(subtotalAmount.amount)
    : 0;
  const currencyCode = subtotalAmount?.currencyCode ?? "INR";
  const freeShippingThreshold = 999;

  if (lines.length === 0) {
    return (
      <div className="checkout-empty-card">
        <ShoppingBag size={36} />
        <h2>Your shopping bag is empty</h2>
        <p>
          Add an outfit for your little star before reviewing checkout and
          store policies.
        </p>
      </div>
    );
  }

  return (
    <div className="checkout-review-grid">
      <div className="checkout-items-panel">
        <div className="checkout-panel-head">
          <h2>Bag Items ({totalQuantity})</h2>
          <span>
            {subtotalNum >= freeShippingThreshold
              ? "Free delivery unlocked"
              : `Add ${formatMoney({
                  amount: String(
                    Math.max(0, freeShippingThreshold - subtotalNum),
                  ),
                  currencyCode,
                })} more for Free Delivery`}
          </span>
        </div>

        <div className="checkout-line-list">
          {lines.map((line) => {
            const id = line.id ?? "";
            const merchandise = line.merchandise;
            const title = merchandise?.product?.title ?? "Product";
            const handle = merchandise?.product?.handle ?? "";
            const variantTitle =
              merchandise?.title && merchandise.title !== "Default Title"
                ? merchandise.title
                : null;
            const imageUrl = merchandise?.image?.url ?? "";
            const quantity = line.quantity ?? 1;
            const lineTotal = line.cost?.totalAmount;

            return (
              <div className="checkout-line-row" key={id}>
                {imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={imageUrl} alt={title} loading="lazy" />
                ) : (
                  <div className="image-fallback checkout-thumb-fallback">
                    <span>JELLYMIN</span>
                  </div>
                )}
                <div className="checkout-line-meta">
                  <h3>
                    <Link href={handle ? `/products/${handle}` : "/"}>
                      {title}
                    </Link>
                  </h3>
                  {variantTitle && <p>{variantTitle}</p>}
                  <small>Qty: {quantity}</small>
                </div>
                <strong className="checkout-line-price">
                  {lineTotal?.amount
                    ? formatMoney({
                        amount: lineTotal.amount,
                        currencyCode: lineTotal.currencyCode ?? currencyCode,
                      })
                    : "—"}
                </strong>
              </div>
            );
          })}
        </div>

        <div className="checkout-erp-note" role="note">
          <Truck size={18} />
          <div>
            <strong>Shopify Checkout Requirements (VasyERP Sync)</strong>
            <p>
              On Shopify Checkout, please enter your exact{" "}
              <strong>First &amp; Last Name</strong>, <strong>Email</strong>,{" "}
              <strong>Reachable Phone Number</strong> (used for delivery call
              confirmation), and <strong>Complete Address with PIN Code</strong>.
            </p>
          </div>
        </div>
      </div>

      <aside className="checkout-summary-panel summary-sticky">
        <h2>Order Summary</h2>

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
            <span>Shipping</span>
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

        <div className="checkout-policy-box">
          <div className="checkout-policy-title">
            <ShieldAlert size={16} />
            <span>Mandatory Store Policy Agreement</span>
          </div>
          <label className="checkout-policy-check">
            <input
              type="checkbox"
              checked={policyAccepted}
              onChange={(event) => setPolicyAccepted(event.target.checked)}
              data-testid="checkout-policy-checkbox"
            />
            <span>
              I agree to the{" "}
              <Link href="/privacy-policy">
                Privacy, Damage &amp; Cancellation Policy
              </Link>
              : no general returns; damaged or wrong items require a{" "}
              <strong>72-hour uncut unboxing video</strong>; and orders cannot
              be cancelled once placed unless the delivery call goes unanswered
              before delivery.
            </span>
          </label>
        </div>

        {isConfigured && checkoutUrl ? (
          policyAccepted ? (
            <a
              href={checkoutUrl}
              className="primary-button"
              style={{ width: "100%", textDecoration: "none" }}
              data-testid="proceed-shopify-checkout"
            >
              <Lock size={15} /> Continue to Shopify Checkout{" "}
              <ArrowRight size={15} />
            </a>
          ) : (
            <button
              type="button"
              className="primary-button"
              disabled
              style={{ width: "100%", opacity: 0.55, cursor: "not-allowed" }}
              data-testid="proceed-shopify-checkout-disabled"
            >
              <Lock size={15} /> Accept Policy to Continue
            </button>
          )
        ) : (
          <div className="checkout-preview-notice">
            <button
              type="button"
              className="primary-button"
              disabled
              style={{ width: "100%", opacity: 0.65, cursor: "not-allowed" }}
              data-testid="checkout-preview-button"
            >
              <Lock size={15} />{" "}
              {policyAccepted
                ? "Shopify Managed Checkout Ready (.env.local required)"
                : "Accept Policy to Enable Checkout"}
            </button>
            <p>
              Live payment and order creation run securely on{" "}
              <strong>Shopify Managed Checkout</strong> once your Shopify
              Storefront credentials and live products are connected in{" "}
              <code>.env.local</code>.
            </p>
          </div>
        )}

        <p className="checkout-secure-footnote">
          Payments, GST, and order capture are processed by Shopify — Jellymins
          never stores raw card or UPI credentials.
        </p>
      </aside>
    </div>
  );
}
