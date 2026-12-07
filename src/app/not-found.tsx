import {handleShopifyRedirects} from '@shopify/hydrogen';
import {headers} from 'next/headers';
import {redirect} from 'next/navigation';
import {connection} from 'next/server';
import {Suspense} from 'react';

import {routeTemplates} from '@/lib/route-templates';
import {getStorefrontClient} from '@/lib/storefront';

async function RedirectChecker() {
  await connection();
  const requestHeaders = await headers();
  const url = requestHeaders.get('x-storefront-url');

  if (url) {
    const storefrontClient = await getStorefrontClient();
    const result = await handleShopifyRedirects({
      request: new Request(url, {headers: requestHeaders}),
      routeTemplates,
      storefrontClient,
    });
    const location = result?.headers.get('location');
    if (location) {
      redirect(location);
    }
  }

  return null;
}

export default function NotFound() {
  return (
    <main>
      <Suspense fallback={null}>
        <RedirectChecker />
      </Suspense>
      <h1>404 — Page Not Found</h1>
    </main>
  );
}
