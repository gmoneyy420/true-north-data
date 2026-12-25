import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/terms", "/privacy", "/refunds"],
      disallow: ["/admin", "/api/"],
    },
    sitemap: "https://data.truenorthpm.xyz/sitemap.xml",
  };
}
