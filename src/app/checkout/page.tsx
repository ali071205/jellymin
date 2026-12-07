"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Clock,
  CreditCard,
  MapPin,
  ShoppingBag,
  Smartphone,
  Wallet,
} from "lucide-react";
import {
  useStorefrontCart,
  useStorefrontUI,
} from "@/components/providers/ShopifyProviders";
import { formatMoney } from "@/lib/shopify/format";

function formatEtaDate(daysAhead: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export default function CheckoutPage() {
  const router = useRouter();
  const {
    isConfigured,
    lines,
    totalQuantity,
    subtotalAmount,
    checkoutUrl,
    clearPreviewCart,
  } = useStorefrontCart();
  const { placePreviewOrder } = useStorefrontUI();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [altPhone, setAltPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");
  const [addressType, setAddressType] = useState("Home");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card">("upi");
  const [error, setError] = useState("");

  const subtotal = subtotalAmount?.amount
    ? Number.parseFloat(subtotalAmount.amount)
    : 0;
  const currencyCode = subtotalAmount?.currencyCode ?? "INR";
  const shippingFee = subtotal >= 999 || subtotal === 0 ? 0 : 79;
  const total = subtotal + shippingFee;
  const deliveryDays = "4–5 days";
  const etaDate = formatEtaDate(5);

  if (isConfigured && checkoutUrl && checkoutUrl.startsWith("http")) {
    return (
      <main className="checkout-page section-wrap">
        <Link href="/" className="text-button back-button">
          ← Back to Shop
        </Link>
        <div className="empty-state">
          <ShoppingBag size={36} style={{ margin: "0 auto 10px" }} />
          <h3>Shopify Managed Checkout</h3>
          <p>
            Your bag ({totalQuantity} items) is synced with Shopify. Continue to
            Shopify Checkout to complete your order securely.
          </p>
          <a
            href={checkoutUrl}
            className="primary-button"
            style={{
              textDecoration: "none",
              display: "inline-flex",
              width: "auto",
            }}
          >
            Continue to Shopify Checkout <ArrowRight size={15} />
          </a>
        </div>
      </main>
    );
  }

  if (lines.length === 0) {
    return (
      <main className="checkout-page section-wrap">
        <Link href="/" className="text-button back-button">
          ← Back to Shop
        </Link>
        <div className="empty-state">
          <ShoppingBag size={36} style={{ margin: "0 auto 10px" }} />
          <h3>Your bag is empty</h3>
          <p>Add an outfit from the storefront before checking out.</p>
          <Link
            href="/"
            className="primary-button"
            style={{
              textDecoration: "none",
              display: "inline-flex",
              width: "auto",
            }}
          >
            Browse Catalog
          </Link>
        </div>
      </main>
    );
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (
      !name.trim() ||
      phone.trim().length < 10 ||
      !email.trim().includes("@") ||
      !address.trim() ||
      !city.trim() ||
      !stateName.trim() ||
      pincode.trim().length < 6
    ) {
      setError(
        "Please fill all required fields (valid email, 10-digit mobile, state & 6-digit PIN).",
      );
      return;
    }

    setError("");
    placePreviewOrder({
      customerName: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      addressType,
      address: `${address.trim()}, ${city.trim()}, ${stateName.trim()} - ${pincode.trim()}`,
      deliveryDays,
      etaDate,
      paymentMethod: paymentMethod === "upi" ? "UPI / QR" : "Card",
      subtotal,
      shippingFee,
      total,
      items: lines.map((line) => ({
        title: line.merchandise?.product?.title ?? "Product",
        variantTitle: line.merchandise?.title ?? "Default",
        quantity: line.quantity ?? 1,
        amount: line.cost?.totalAmount?.amount ?? "0",
        currencyCode: line.cost?.totalAmount?.currencyCode ?? currencyCode,
        imageUrl: line.merchandise?.image?.url ?? "",
      })),
    });
    clearPreviewCart();
    router.push("/orders");
  };

  return (
    <main className="checkout-page section-wrap">
      <Link href="/" className="text-button back-button">
        ← Back to Shop
      </Link>
      <div className="section-heading">
        <h2>Checkout</h2>
        <span>{totalQuantity} items</span>
      </div>

      <form className="checkout-grid" onSubmit={handleSubmit}>
        <div className="checkout-form-col">
          <div className="checkout-card">
            <h3>
              <MapPin size={17} /> Delivery Address
            </h3>
            {error && <p className="checkout-error">{error}</p>}
            <div className="form-grid">
              <label className="form-field">
                <span>Parent / Full Name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                />
              </label>
              <label className="form-field">
                <span>Mobile Number</span>
                <input
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="10-digit mobile"
                />
              </label>
              <label className="form-field">
                <span>Email Address</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. parent@email.com"
                />
              </label>
              <label className="form-field">
                <span>Alternate Phone (Optional)</span>
                <input
                  type="tel"
                  maxLength={10}
                  value={altPhone}
                  onChange={(e) =>
                    setAltPhone(e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="Optional backup number"
                />
              </label>
              <label className="form-field full">
                <span>House / Flat, Street &amp; Landmark</span>
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. 14 Rose Villa, MG Road, Near City Park"
                />
              </label>
              <label className="form-field">
                <span>City</span>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Mumbai"
                />
              </label>
              <label className="form-field">
                <span>State</span>
                <input
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  placeholder="e.g. Maharashtra"
                />
              </label>
              <label className="form-field">
                <span>PIN Code</span>
                <input
                  maxLength={6}
                  value={pincode}
                  onChange={(e) =>
                    setPincode(e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="6-digit PIN"
                />
              </label>
              <div className="form-field">
                <span>Address Type</span>
                <div className="address-type-row">
                  {["Home", "Work", "Other"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={
                        addressType === type ? "type-pill active" : "type-pill"
                      }
                      onClick={() => setAddressType(type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              <label className="form-field full">
                <span>Delivery Instructions (Optional)</span>
                <input
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Call on arrival or leave with security"
                />
              </label>
            </div>
          </div>

          <div className="checkout-card">
            <h3>
              <Wallet size={17} /> Online Payment
            </h3>
            <div className="payment-grid">
              {[
                { id: "upi" as const, label: "UPI / QR", icon: Smartphone },
                {
                  id: "card" as const,
                  label: "Debit / Credit Card",
                  icon: CreditCard,
                },
              ].map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={
                      paymentMethod === opt.id
                        ? "pay-chip selected"
                        : "pay-chip"
                    }
                    onClick={() => setPaymentMethod(opt.id)}
                  >
                    <Icon size={16} />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <aside className="checkout-summary-col">
          <div className="checkout-card summary-sticky">
            <h3>Order Summary</h3>
            <div className="summary-items">
              {lines.map((line) => {
                const id = line.id ?? "";
                const title = line.merchandise?.product?.title ?? "Product";
                const variantTitle = line.merchandise?.title ?? "";
                const imageUrl = line.merchandise?.image?.url ?? "";
                const qty = line.quantity ?? 1;
                const amount = line.cost?.totalAmount?.amount ?? "0";
                return (
                  <div className="summary-item" key={id}>
                    {imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={imageUrl} alt={title} loading="lazy" />
                    ) : (
                      <div className="image-fallback">
                        <span>JELLYMIN</span>
                      </div>
                    )}
                    <div>
                      <strong>{title}</strong>
                      <span>
                        {variantTitle} · Qty {qty}
                      </span>
                    </div>
                    <b>{formatMoney({ amount, currencyCode })}</b>
                  </div>
                );
              })}
            </div>
            <div className="summary-eta">
              <Clock size={15} />
              <span>
                Estimated arrival in <strong>{deliveryDays}</strong> (by{" "}
                {etaDate})
              </span>
            </div>
            <div className="summary-rows">
              <div>
                <span>Subtotal</span>
                <span>
                  {formatMoney({ amount: String(subtotal), currencyCode })}
                </span>
              </div>
              <div>
                <span>Delivery</span>
                <span>
                  {shippingFee === 0
                    ? "FREE"
                    : formatMoney({
                        amount: String(shippingFee),
                        currencyCode,
                      })}
                </span>
              </div>
              <div className="summary-total">
                <strong>Total</strong>
                <strong>
                  {formatMoney({ amount: String(total), currencyCode })}
                </strong>
              </div>
            </div>
            <button type="submit" className="primary-button summary-place-btn">
              Place Order —{" "}
              {formatMoney({ amount: String(total), currencyCode })}
            </button>
          </div>
        </aside>
      </form>
    </main>
  );
}
