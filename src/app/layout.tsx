import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";
import { ShopifyProviders } from "@/components/providers/ShopifyProviders";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { WishlistDrawer } from "@/components/cart/WishlistDrawer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { shopifyConfig } from "@/lib/shopify/config";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(shopifyConfig.siteUrl),
  title: {
    default: "Jellymin — Just for Little Stars",
    template: "%s | Jellymin",
  },
  description:
    "Jellymin — Just for little stars. Boys and girls fashion storefront powered by Shopify.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Jellymin — Just for Little Stars",
    description:
      "Playful, breathable outfits crafted for boys and girls. Powered by Shopify.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <body>
        <ShopifyProviders>
          <div className="store-app">
            <Navbar />
            {children}
            <Footer />
            <CartDrawer />
            <WishlistDrawer />
            <MobileBottomNav />
          </div>
        </ShopifyProviders>
      </body>
    </html>
  );
}
