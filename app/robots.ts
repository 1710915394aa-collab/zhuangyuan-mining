import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/content";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/en/automation", "/zh/automation", "/purchase-link-jy20240430.html"]
    },
    sitemap: `${siteUrl}/sitemap.xml`
  };
}
