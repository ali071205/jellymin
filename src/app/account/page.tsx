import type {Metadata} from 'next';
import Link from 'next/link';
import {connection} from 'next/server';
import {Suspense} from 'react';
import {CheckCircle2, ExternalLink, Package, ShieldCheck, Truck, User} from 'lucide-react';

import {getOptionalServerEnv} from '@/lib/env';
import {getCustomerOrders, getCustomerProfile} from '@/lib/services/account';
import {formatMoney} from '@/lib/shopify/format';

export const metadata: Metadata = {
  title: 'Account & Order Status',
  description: 'Sign in with your Shopify Customer Account to view profile details and live order status.',
  robots: {index: false, follow: false},
};

function getOrderStepIndex(fulfillmentStatus: string): number {
  const status = fulfillmentStatus.toUpperCase();
  if (status === 'FULFILLED') return 3;
  if (status === 'IN_PROGRESS' || status === 'PARTIALLY_FULFILLED') return 2;
  if (status === 'ON_HOLD' || status === 'SCHEDULED' || status === 'OPEN') return 1;
  return 0;
}

function formatStatusLabel(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

const TRACK_STEPS = [
  {label: 'Order Placed', icon: CheckCircle2},
  {label: 'Preparing', icon: Package},
  {label: 'In Transit', icon: Truck},
  {label: 'Delivered', icon: ShieldCheck},
] as const;

async function AccountContent({
  searchParams,
}: {
  searchParams: Promise<{refreshed?: string}>;
}) {
  await connection();
  const env = getOptionalServerEnv();

  if (!env) {
    return (
      <div className="account-auth-card" data-testid="account-unconfigured">
        <div className="account-badge">
          <User size={22} />
        </div>
        <h1>Account &amp; Order Status</h1>
        <p>
          Customer login and live order tracking run through the{' '}
          <strong>Shopify Customer Account API</strong> (OAuth). Connect{' '}
          <code>SHOPIFY_SHOP_ID</code>,{' '}
          <code>NEXT_PUBLIC_SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID</code>, and{' '}
          <code>SESSION_SECRET</code> in <code>.env.local</code> (and configure your Headless
          Callback / Logout URIs in Shopify Admin) to enable live sign-in.
        </p>
      </div>
    );
  }

  const {refreshed} = await searchParams;
  const refreshAttempted = refreshed === '1';
  const account = await getCustomerProfile({
    refreshAttempted,
    returnTo: '/account',
  });

  if (account.status === 'signed-out') {
    return (
      <div className="account-auth-card" data-testid="account-signed-out">
        <div className="account-badge">
          <User size={22} />
        </div>
        <h1>Sign in to Jellymins</h1>
        <p>
          Sign in securely with your Shopify Customer Account to view your saved addresses and
          track live order dispatch status.
        </p>
        <a
          href="/account/login?return_to=/account"
          className="primary-button"
          style={{textDecoration: 'none'}}
          data-testid="shopify-login-link"
        >
          Sign in with Shopify
        </a>
      </div>
    );
  }

  if (account.status === 'error') {
    return (
      <div className="account-auth-card" role="alert">
        <h1>Unable to load account</h1>
        <p>Your session could not be verified. Please sign in again with Shopify.</p>
        <a
          href="/account/login?return_to=/account"
          className="primary-button"
          style={{textDecoration: 'none'}}
        >
          Sign in again
        </a>
      </div>
    );
  }

  const ordersResult = await getCustomerOrders({
    first: 10,
    refreshAttempted,
    returnTo: '/account',
  });

  const {customer} = account;
  const orders = ordersResult.status === 'signed-in' ? ordersResult.orders.nodes : [];

  return (
    <div className="account-dashboard" data-testid="account-signed-in">
      <section className="account-profile-card">
        <div>
          <span className="policy-kicker">Verified Shopify Account</span>
          <h1>
            {customer.firstName || customer.lastName
              ? `${customer.firstName ?? ''} ${customer.lastName ?? ''}`.trim()
              : customer.displayName}
          </h1>
          <div className="account-contact-meta">
            {customer.emailAddress?.emailAddress && (
              <span>{customer.emailAddress.emailAddress}</span>
            )}
            {customer.phoneNumber?.phoneNumber && (
              <span>{customer.phoneNumber.phoneNumber}</span>
            )}
          </div>
          {customer.defaultAddress && (
            <p className="account-address-line">
              {[
                customer.defaultAddress.address1,
                customer.defaultAddress.city,
                customer.defaultAddress.zoneCode,
                customer.defaultAddress.zip,
                customer.defaultAddress.country,
              ]
                .filter(Boolean)
                .join(', ')}
            </p>
          )}
        </div>

        <div className="account-actions-col">
          <form method="post" action="/account/logout">
            <button type="submit" className="primary-button">
              Sign out
            </button>
          </form>
        </div>
      </section>

      <section className="orders-section" id="orders">
        <div className="section-heading">
          <h2>Order Status &amp; History</h2>
          <span>{orders.length} orders</span>
        </div>

        {ordersResult.status === 'error' ? (
          <div className="empty-state" role="alert">
            <h3>Could not load orders right now</h3>
            <p>Please refresh the page or check your Shopify order confirmation email.</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <h3>No orders placed yet</h3>
            <p>
              Once you complete Shopify Checkout, your order status and dispatch tracking will
              appear here automatically.
            </p>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => {
              const stepIdx = getOrderStepIndex(String(order.fulfillmentStatus ?? ''));
              const processedDate = new Date(order.processedAt).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              });

              return (
                <article className="order-card" key={order.id}>
                  <div className="order-card-head">
                    <div>
                      <h3>Order #{order.number}</h3>
                      <p>Placed on {processedDate}</p>
                    </div>
                    <div className="order-badges">
                      <span className="order-status-pill">
                        {formatStatusLabel(String(order.financialStatus ?? 'PAID'))}
                      </span>
                      <span className="order-status-pill active">
                        {formatStatusLabel(String(order.fulfillmentStatus ?? 'UNFULFILLED'))}
                      </span>
                      <strong>
                        {formatMoney({
                          amount: String(order.totalPrice.amount),
                          currencyCode: String(order.totalPrice.currencyCode),
                        })}
                      </strong>
                    </div>
                  </div>

                  <div className="order-tracker">
                    <div className="order-tracker-line" />
                    {TRACK_STEPS.map((step, index) => {
                      const StepIcon = step.icon;
                      const done = index <= stepIdx;
                      return (
                        <div
                          key={step.label}
                          className={done ? 'track-step done' : 'track-step'}
                        >
                          <span className="track-badge">
                            <StepIcon size={14} />
                          </span>
                          <small>{step.label}</small>
                        </div>
                      );
                    })}
                  </div>

                  <div className="order-items-mini">
                    {order.lineItems.nodes.map((item) => (
                      <div className="order-item-row" key={item.id}>
                        <span>
                          {item.title}
                          {item.variantTitle ? ` (${item.variantTitle})` : ''} × {item.quantity}
                        </span>
                        <strong>
                          {item.totalPrice
                            ? formatMoney({
                                amount: String(item.totalPrice.amount),
                                currencyCode: String(item.totalPrice.currencyCode),
                              })
                            : '—'}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="order-card-foot">
                    <Link href="/privacy-policy#damage-policy" className="text-button">
                      72h Damage Claim Policy
                    </Link>
                    {order.statusPageUrl && (
                      <a
                        href={order.statusPageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-button"
                      >
                        Shopify Status Page <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{refreshed?: string}>;
}) {
  return (
    <main className="section-wrap account-page">
      <Suspense fallback={<p>Loading account &amp; order status...</p>}>
        <AccountContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
