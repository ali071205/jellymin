import type {Metadata} from 'next';

import {CheckoutReviewClient} from '@/components/cart/CheckoutReviewClient';

export const metadata: Metadata = {
  title: 'Review & Checkout',
  description:
    'Review your Jellymins bag, confirm our 72-hour unboxing video and cancellation policy, and continue to Shopify Managed Checkout.',
  robots: {index: false, follow: false},
};

export default function CheckoutReviewPage() {
  return (
    <main className="section-wrap checkout-review-page">
      <div className="section-heading">
        <div>
          <h1>Review &amp; Checkout</h1>
          <p className="checkout-sub">
            Verify your items and store policies before proceeding to Shopify Managed Checkout.
          </p>
        </div>
      </div>

      <CheckoutReviewClient />
    </main>
  );
}
