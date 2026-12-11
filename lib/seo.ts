export const isPublicProduction = process.env.VERCEL_ENV === "production";

const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (isPublicProduction && process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`
    : undefined);

export const productionBase = (() => {
  if (!configuredSiteUrl) {
    if (isPublicProduction) {
      throw new Error(
        "Set NEXT_PUBLIC_SITE_URL or enable VERCEL_PROJECT_PRODUCTION_URL for the Vercel production deployment.",
      );
    }

    return undefined;
  }

  let url: URL;
  try {
    url = new URL(configuredSiteUrl);
  } catch {
    throw new Error("NEXT_PUBLIC_SITE_URL must be a valid HTTPS origin.");
  }

  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be a valid HTTPS origin.");
  }

  return url;
})();
