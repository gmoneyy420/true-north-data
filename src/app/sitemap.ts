import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE = "https://data.truenorthpm.xyz";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/terms", "/privacy", "/refunds"].map((path) => ({
    url: `${BASE}${path === "/" ? "/" : path}`,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.6,
  }));
}
