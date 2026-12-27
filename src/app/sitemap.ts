import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE = "https://truenorthdata.pro";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/get-quotes/", "/terms/", "/privacy/", "/refunds/"].map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.6,
  }));
}
