import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE = "https://truenorthdata.pro";
const LASTMOD = "2026-12-27";

const PATHS = [
  "/",
  "/get-quotes/",
  "/terms/",
  "/privacy/",
  "/refunds/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: LASTMOD,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.6,
  }));
}
