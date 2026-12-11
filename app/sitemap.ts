import type { MetadataRoute } from "next";
import { isPublicProduction, productionBase } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isPublicProduction) return [];

  if (!productionBase) {
    throw new Error("Production sitemap requires NEXT_PUBLIC_SITE_URL.");
  }

  return [{ url: productionBase.origin }];
}
