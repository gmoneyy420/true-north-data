import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://data.truenorthpm.xyz"),
  title: "True North Data Services",
  description:
    "True North Data Services sells ready-to-buy commercial datasets, starting with Wisconsin Property Leads, and builds custom data pulls, list enrichment, and automated pipelines on request.",
  alternates: { canonical: "https://data.truenorthpm.xyz/" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "True North Data Services",
    url: "https://data.truenorthpm.xyz/",
    siteName: "True North Data Services",
    images: [{ url: "https://data.truenorthpm.xyz/og.jpg", width: 1200, height: 630, type: "image/jpeg" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <meta property="og:title" content="True North Data Services" />
        <meta property="og:url" content="https://data.truenorthpm.xyz/" />
        <meta property="og:image" content="https://data.truenorthpm.xyz/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body>{children}</body>
    </html>
  );
}
