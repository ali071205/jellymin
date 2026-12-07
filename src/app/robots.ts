import type { MetadataRoute } from "next";
import { shopifyConfig } from "@/lib/shopify/config";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = shopifyConfig.siteUrl.replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
