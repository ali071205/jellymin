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
import {getServerCart} from '@/lib/cart-server';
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
  const cartData = getServerCart();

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
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <body>
        <Suspense fallback={null}>
          <AppShell>{children}</AppShell>
        </Suspense>
      </body>
    </html>
  );
}
