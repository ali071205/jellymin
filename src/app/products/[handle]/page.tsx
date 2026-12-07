import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/storefront/ProductDetailClient";
import { getProductByHandle } from "@/lib/shopify/catalog";
import { isShopifyConfigured } from "@/lib/shopify/config";
import { getPreviewProductByHandle } from "@/lib/shopify/preview";

export const revalidate = 60;

interface ProductPageProps {
  params: Promise<{ handle: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProductByHandle(handle);

  if (!product) {
    return { title: "Product" };
  }

  return {
    title: product.seo.title || product.title,
    description: product.seo.description || product.description,
    alternates: {
      canonical: `/products/${handle}`,
    },
    openGraph: {
      title: product.seo.title || product.title,
      description: product.seo.description || product.description,
      images: product.featuredImage?.url ? [product.featuredImage.url] : [],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params;
  const configured = isShopifyConfigured();

  if (!configured) {
    const previewProduct = getPreviewProductByHandle(handle);
    if (previewProduct) {
      return <ProductDetailClient product={previewProduct} />;
    }
    return (
      <main className="section-wrap">
        <div className="empty-state">
          <h3>Connect Shopify to View Product Details</h3>
          <p>
            Configure your Shopify Storefront API credentials in{" "}
            <code>.env.local</code> to load live product variants, pricing, and
            VasyERP inventory.
          </p>
          <Link
            href="/"
            className="primary-button"
            style={{ textDecoration: "none", display: "inline-flex" }}
          >
            Back to Storefront
          </Link>
        </div>
      </main>
    );
  }

  const product = await getProductByHandle(handle);
  if (!product) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.featuredImage?.url ? [product.featuredImage.url] : [],
    brand: {
      "@type": "Brand",
      name: product.vendor || "Jellymin",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: product.priceRange.minVariantPrice.currencyCode,
      price: product.priceRange.minVariantPrice.amount,
      availability: product.availableForSale
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailClient product={product} />
    </>
  );
}
