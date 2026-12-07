import { HomeStorefrontClient } from "@/components/storefront/HomeStorefrontClient";
import { getProducts } from "@/lib/shopify/catalog";
import { isShopifyConfigured } from "@/lib/shopify/config";

export const revalidate = 60;

export default async function HomePage() {
  const configured = isShopifyConfigured();
  const productsResult = await getProducts({
    first: 24,
    sortKey: "BEST_SELLING",
  });

  return (
    <HomeStorefrontClient
      initialProducts={productsResult.nodes}
      initialPageInfo={productsResult.pageInfo}
      isConfigured={configured}
    />
  );
}
