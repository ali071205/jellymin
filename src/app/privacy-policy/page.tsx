import type {Metadata} from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy, Damage & Cancellation Policy',
  description:
    'Jellymins unified Privacy Policy (India DPDP Act 2023), 72-hour damaged/wrong-item unboxing video policy, and order cancellation rules.',
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="section-wrap policy-page">
      <div className="policy-card">
        <div className="policy-header">
          <span className="policy-kicker">Store Policies &amp; Data Protection</span>
          <h1>Privacy, Damage &amp; Cancellation Policy</h1>
          <p className="policy-meta">
            Jellymins Storefront · Compliant with India&apos;s Digital Personal Data Protection
            (DPDP) Act, 2023
          </p>
        </div>

        <div className="policy-highlight" role="note">
          <strong>Key Policy Summary:</strong> No general returns. Damaged or wrong products are
          accepted only within <strong>72 hours of delivery</strong> with an{' '}
          <strong>uncut unboxing video</strong>. Orders <strong>cannot be cancelled</strong> after
          placement unless the delivery call is unanswered before delivery.
        </div>

        <section className="policy-section" id="damage-policy">
          <h2>1. No General Return Policy — Damaged or Wrong Product Only (72 Hours)</h2>
          <p>
            Jellymins does <strong>not</strong> offer general returns, size-preference returns, or
            change-of-mind returns after delivery. A replacement or refund is issued{' '}
            <strong>only</strong> if you receive a damaged, defective, or wrong item:
          </p>
          <ul>
            <li>
              <strong>72-Hour Claim Window:</strong> Report the issue within{' '}
              <strong>72 hours of delivery</strong> by emailing{' '}
              <a href="mailto:hello@jellymin.in">hello@jellymin.in</a> with your Order ID.
            </li>
            <li>
              <strong>Mandatory Uncut Unboxing Video:</strong> A continuous,{' '}
              <strong>360° uncut unboxing video</strong> starting from the sealed package (with the
              shipping label clearly visible) through opening and showing the damaged or wrong item
              is strictly mandatory.
            </li>
            <li>
              <strong>No Edited Clips or Photos Only:</strong> Paused, cropped, or edited videos and
              standalone photos without the uncut parcel-opening video cannot be approved.
            </li>
          </ul>
        </section>

        <section className="policy-section" id="cancellation-policy">
          <h2>2. Order Cancellation &amp; Shipping Rules</h2>
          <ul>
            <li>
              <strong>No Cancellation After Order Placement:</strong> Once an order is placed, it
              cannot be cancelled by the customer as it is immediately queued for dispatch.
            </li>
            <li>
              <strong>Pre-Delivery Call Unanswered Exception:</strong> An order is cancelled before
              delivery <strong>only if</strong> the customer does not pick up / answer the delivery
              verification call prior to handover.
            </li>
            <li>
              <strong>Shipping &amp; Checkout Accuracy:</strong> Free standard shipping applies on
              orders above ₹999. Accurate First &amp; Last Name, Email, reachable Phone Number, and
              complete address with PIN code are required at Shopify Checkout.
            </li>
          </ul>
        </section>

        <section className="policy-section">
          <h2>3. Personal Data We Collect &amp; Specific Purpose (DPDP Act, 2023)</h2>
          <p>
            Jellymins acts as the Data Fiduciary (<a href="mailto:hello@jellymin.in">hello@jellymin.in</a>
            , Mon–Sat, 10 AM – 7 PM IST) and collects only the data necessary to fulfill your order:
          </p>
          <ul>
            <li>
              <strong>Identity &amp; Contact Details:</strong> First name, last name, email address,
              and phone number — used for order confirmation, delivery confirmation calls, VasyERP
              invoicing, and support.
            </li>
            <li>
              <strong>Shipping &amp; Billing Address:</strong> Complete street address and PIN code
              for courier delivery and ERP order sync.
            </li>
            <li>
              <strong>Order &amp; Claim Media:</strong> Order history, Shopify Checkout transaction
              status (we never store raw card/UPI credentials), and any 72-hour unboxing video
              submitted solely to verify a damaged/wrong item claim.
            </li>
            <li>
              <strong>Session &amp; Security Data:</strong> Encrypted <code>HttpOnly</code> cookies
              for Shopify Customer Account OAuth and shopping bag persistence, plus server-forwarded
              buyer IP headers for fraud and rate-limit protection.
            </li>
          </ul>
        </section>

        <section className="policy-section">
          <h2>4. Third-Party Processors &amp; Children&apos;s Privacy</h2>
          <ul>
            <li>
              <strong>Essential Fulfillment Partners Only:</strong> We never sell customer data. Data
              is shared only with <strong>Shopify Inc.</strong> (storefront, OAuth login, Managed
              Checkout), <strong>VasyERP</strong> (inventory and tax/GST billing), and{' '}
              <strong>Courier Partners</strong> (doorstep delivery and delivery calls).
            </li>
            <li>
              <strong>Children&apos;s Privacy:</strong> Purchases and account logins are intended
              strictly for parents and legal guardians (18+). We do not knowingly collect personal
              data directly from minors without guardian involvement.
            </li>
          </ul>
        </section>

        <section className="policy-section">
          <h2>5. Your Rights &amp; Grievance Redressal</h2>
          <ul>
            <li>
              <strong>Access, Correction &amp; Erasure:</strong> View your profile and orders in{' '}
              <Link href="/account">Account</Link> or email{' '}
              <a href="mailto:hello@jellymin.in">hello@jellymin.in</a> to correct or erase data (once
              active orders and statutory tax retention obligations conclude).
            </li>
            <li>
              <strong>Consent Withdrawal &amp; Board Escalation:</strong> You may withdraw
              non-essential consent anytime or escalate unresolved grievances to the Data Protection
              Board of India.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
