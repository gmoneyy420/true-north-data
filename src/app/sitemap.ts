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
  "/samples/homeowner_triggers_austin_dallas_tx_sample_5.csv",
  "/samples/homeowner_triggers_chicago_cook_il_sample_5.csv",
  "/samples/homeowner_triggers_columbus_cuyahoga_oh_sample_5.csv",
  "/samples/homeowner_triggers_denver_co_sample_5.csv",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: LASTMOD,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.6,
  }));
}
