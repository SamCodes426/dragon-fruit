import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { env } from "@/env";

export default function robots(): MetadataRoute.Robots {
  // Keep preview deployments out of search results.
  const isProduction = env.NEXT_PUBLIC_APP_ENV === "production";

  return {
    rules: isProduction
      ? [{ userAgent: "*", allow: "/", disallow: ["/api/"] }]
      : [{ userAgent: "*", disallow: "/" }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
