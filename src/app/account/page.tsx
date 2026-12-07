import type {Metadata} from 'next';
import Link from 'next/link';
import {connection} from 'next/server';
import {Suspense} from 'react';

import {getCustomerProfile} from '@/lib/services/account';

export const metadata: Metadata = {
  title: 'Account',
  robots: {index: false, follow: false},
};

async function AccountContent({
  searchParams,
}: {
  searchParams: Promise<{refreshed?: string}>;
}) {
  await connection();
  const {refreshed} = await searchParams;
  const account = await getCustomerProfile({
    refreshAttempted: refreshed === '1',
    returnTo: '/account',
  });

  if (account.status === 'signed-out') {
    return (
      <div className="empty-state">
        <h2>Sign in to Jellymins</h2>
        <p>View your profile, saved addresses, and order history.</p>
        <a
          href="/account/login?return_to=/account"
          className="primary-button"
          style={{textDecoration: 'none', display: 'inline-flex'}}
        >
          Sign in with Shopify
        </a>
      </div>
    );
  }

  if (account.status === 'error') {
    return (
      <div className="empty-state" role="alert">
        <h2>Unable to load account</h2>
        <p>Please try signing in again.</p>
        <a
          href="/account/login?return_to=/account"
          className="primary-button"
          style={{textDecoration: 'none', display: 'inline-flex'}}
        >
          Sign in
        </a>
      </div>
    );
  }

  const {customer} = account;
  return (
    <div className="empty-state" style={{textAlign: 'left', maxWidth: 520, margin: '0 auto'}}>
      <h2>
        {customer.firstName ?? ''} {customer.lastName ?? ''}
      </h2>
      {customer.emailAddress?.emailAddress ? (
        <p>{customer.emailAddress.emailAddress}</p>
      ) : null}
      <div style={{display: 'flex', gap: 12, marginTop: 16}}>
        <Link
          href="/"
          className="text-button"
          style={{textDecoration: 'none', display: 'inline-flex', alignItems: 'center'}}
        >
          Continue Shopping
        </Link>
        <form method="post" action="/account/logout">
          <button type="submit" className="primary-button">
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{refreshed?: string}>;
}) {
  return (
    <main className="section-wrap product-section">
      <Suspense fallback={<p>Loading account...</p>}>
        <AccountContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
