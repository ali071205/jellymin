"use client";

import Link from "next/link";
import { CheckCircle2, Clock, Home, Package, Truck } from "lucide-react";
import { motion } from "motion/react";
import { useStorefrontUI } from "@/components/providers/ShopifyProviders";
import { shopifyConfig } from "@/lib/shopify/config";
import { formatMoney } from "@/lib/shopify/format";

export default function OrdersPage() {
  const { orders, latestOrderId } = useStorefrontUI();

  return (
    <main className="orders-page section-wrap">
      <Link href="/" className="text-button back-button">
        ← Back to Shop
      </Link>
      <div className="section-heading">
        <h2>Your Orders</h2>
        <span>{orders.length} orders</span>
      </div>

      {shopifyConfig.customerAccountUrl ? (
        <div className="active-filter-row" style={{ marginBottom: 18 }}>
          <span>
            Signed-in Shopify customers can view live synced orders in Shopify
            Account.
          </span>
          <a
            href={shopifyConfig.customerAccountUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open Shopify Account
          </a>
        </div>
      ) : null}

      {orders.length === 0 ? (
        <div className="empty-state orders-empty">
          <Package size={40} />
          <h3>No orders yet</h3>
          <p>Place your first order from the bag to track delivery here.</p>
          <Link
            href="/"
            className="primary-button"
            style={{
              textDecoration: "none",
              display: "inline-flex",
              width: "auto",
            }}
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => {
            const isLatest = order.id === latestOrderId;
            return (
              <article
                className={isLatest ? "order-card latest" : "order-card"}
                key={order.id}
              >
                {isLatest && (
                  <motion.div
                    className="order-confirmed-banner"
                    initial={{ opacity: 0, y: -10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  >
                    <motion.span
                      className="order-confirmed-icon"
                      initial={{ scale: 0, rotate: -25 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 18,
                        delay: 0.1,
                      }}
                    >
                      <CheckCircle2 size={18} />
                    </motion.span>
                    <span>
                      Order placed! Your little star&apos;s outfit arrives in{" "}
                      <strong>{order.deliveryDays}</strong> (by {order.etaDate}
                      ).
                    </span>
                  </motion.div>
                )}

                <div className="order-head">
                  <div>
                    <span className="order-id">Order #{order.id}</span>
                    <p className="order-date">Placed on {order.placedAt}</p>
                  </div>
                  <div className="order-eta-pill">
                    <Clock size={14} />
                    <span>
                      Arrives in {order.deliveryDays} ({order.etaDate})
                    </span>
                  </div>
                </div>

                <div className="order-tracker" aria-label="Order progress">
                  <div className="order-tracker-line" aria-hidden="true">
                    <motion.span
                      className="order-tracker-fill"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 0.2 }}
                      transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
                    />
                  </div>
                  {[
                    { label: "Order Confirmed", icon: CheckCircle2 },
                    { label: "Packing", icon: Package },
                    { label: "Out for Delivery", icon: Truck },
                    { label: "Delivered", icon: Home },
                  ].map((step, idx) => {
                    const Icon = step.icon;
                    return (
                      <motion.div
                        key={step.label}
                        className={idx === 0 ? "track-step done" : "track-step"}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.08 }}
                      >
                        <span className="track-badge">
                          <Icon size={14} />
                        </span>
                        <small>{step.label}</small>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="order-items">
                  {order.items.map((item, idx) => (
                    <div
                      className="order-item-row"
                      key={`${order.id}-${item.title}-${idx}`}
                    >
                      {item.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.imageUrl} alt={item.title} />
                      ) : (
                        <div className="image-fallback">
                          <span>JELLYMIN</span>
                        </div>
                      )}
                      <div className="order-item-meta">
                        <strong>{item.title}</strong>
                        <span>
                          {item.variantTitle} · Qty: {item.quantity}
                        </span>
                      </div>
                      <b>
                        {formatMoney({
                          amount: item.amount,
                          currencyCode: item.currencyCode,
                        })}
                      </b>
                    </div>
                  ))}
                </div>

                <div className="order-foot">
                  <div>
                    <span>
                      Deliver to: <strong>{order.customerName}</strong> (
                      {order.addressType}) — {order.address}
                    </span>
                    <span>
                      Payment: {order.paymentMethod} · Ph: {order.phone}
                    </span>
                  </div>
                  <strong className="order-total">
                    Total:{" "}
                    {formatMoney({
                      amount: String(order.total),
                      currencyCode: "INR",
                    })}
                  </strong>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
