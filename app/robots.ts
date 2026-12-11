import type { MetadataRoute } from "next";
import { isPublicProduction, productionBase } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  if (!isPublicProduction) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  if (!productionBase) {
    throw new Error("Production robots.txt requires NEXT_PUBLIC_SITE_URL.");
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", productionBase).toString(),
  };
}
