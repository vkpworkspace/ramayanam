import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/navigation";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_CONFIG.baseUrl}/sitemap.xml`,
  };
}
