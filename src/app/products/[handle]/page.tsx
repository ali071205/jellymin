import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/storefront/ProductDetailClient";
import { getProductByHandle, getProducts } from "@/lib/shopify/catalog";
import { isShopifyConfigured } from "@/lib/shopify/config";
import {
  getPreviewProductByHandle,
  getPreviewSuggestions,
} from "@/lib/shopify/preview";

export const revalidate = 60;

interface ProductPageProps {
  params: Promise<{ handle: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { handle } = await params;
  const product =
    (await getProductByHandle(handle)) ?? getPreviewProductByHandle(handle);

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
      return (
        <ProductDetailClient
          product={previewProduct}
          suggestions={getPreviewSuggestions(previewProduct)}
        />
      );
    }
    return (
      <main className="section-wrap">
        <div className="empty-state">
          <h3>Product Not Found</h3>
          <p>Browse our collection to pick another style.</p>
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

  const [product, allProducts] = await Promise.all([
    getProductByHandle(handle),
    getProducts({ first: 8, sortKey: "BEST_SELLING" }),
  ]);

  if (!product) {
    notFound();
  }

  const suggestions = allProducts.nodes
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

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
      <ProductDetailClient product={product} suggestions={suggestions} />
    </>
  );
}
