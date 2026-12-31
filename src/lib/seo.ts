import type { Metadata } from "next";

export const SITE_URL = "https://truenorthdata.pro";
export const SEO_TITLE = "Contractor Intelligence";
export const SEO_IMAGE = "https://truenorthdata.pro/og-image.png?v=20261231-ci";

export function pageMetadata(path: string, description: string, index = true): Metadata {
  const url = SITE_URL + path;
  return {
    title: SEO_TITLE,
    description,
    alternates: { canonical: url },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: SEO_TITLE,
      title: SEO_TITLE,
      description,
      url,
      images: [{ url: SEO_IMAGE, width: 1200, height: 630, alt: SEO_TITLE }],
    },
    twitter: {
      card: "summary_large_image",
      title: SEO_TITLE,
      description,
      images: [SEO_IMAGE],
    },
  };
}
