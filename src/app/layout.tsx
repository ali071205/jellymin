import type {Metadata, Viewport} from 'next';
import {Fredoka, Nunito} from 'next/font/google';
import {connection} from 'next/server';
import {Suspense} from 'react';

import {CartDrawer} from '@/components/cart/CartDrawer';
import {WishlistDrawer} from '@/components/cart/WishlistDrawer';
import {Footer} from '@/components/layout/Footer';
import {MobileBottomNav} from '@/components/layout/MobileBottomNav';
import {Navbar} from '@/components/layout/Navbar';
import {ShopifyProviders} from '@/components/providers/ShopifyProviders';
import {ShopifyScriptsWithNavigation} from '@/components/providers/ShopifyScriptsWithNavigation';
import {getServerCart} from '@/lib/cart-server';
import {getOptionalServerEnv} from '@/lib/env';
import {shopifyConfig} from '@/lib/shopify/config';

import './globals.css';

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-fredoka',
  display: 'swap',
});

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-nunito',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(shopifyConfig.siteUrl),
  title: {
    default: 'Jellymins — Just for Little Stars',
    template: '%s | Jellymins',
  },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  description:
    'Jellymins — Just for little stars. Boys and girls fashion storefront powered by Shopify.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Jellymins — Just for Little Stars',
    description:
      'Playful, breathable outfits crafted for boys and girls. Powered by Shopify.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#111111',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

async function AppShell({children}: {children: React.ReactNode}) {
  await connection();
  // Pass unresolved promise so the static shell streams immediately.
  const cartData = getOptionalServerEnv() ? getServerCart() : undefined;

  return (
    <ShopifyProviders initialCartData={cartData}>
      <div className="store-app">
        <Navbar />
        {children}
        <Footer />
        <CartDrawer />
        <WishlistDrawer />
        <MobileBottomNav />
      </div>
    </ShopifyProviders>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const env = getOptionalServerEnv();
  const shop = env
    ? {
        shopId: env.SHOPIFY_SHOP_ID,
        storefrontId: env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ID,
        myshopifyDomain: env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN,
      }
    : null;

  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <head>
        {shop ? <ShopifyScriptsWithNavigation shop={shop} /> : null}
      </head>
      <body>
        <Suspense fallback={null}>
          <AppShell>{children}</AppShell>
        </Suspense>
      </body>
    </html>
  );
}
