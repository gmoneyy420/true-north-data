import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://data.truenorthpm.xyz"),
  title: "True North Data Services",
  description:
    "Verified, enriched, unmasked commercial parcel, building permit, and business entity intelligence for Wisconsin, Minnesota, and Iowa. Ready-to-import CSV and Parquet datasets with instant Stripe checkout.",
  alternates: { canonical: "https://data.truenorthpm.xyz/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/images/true-north-icon.png", type: "image/png", sizes: "256x256" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "True North Data Services",
    url: "https://data.truenorthpm.xyz/",
    siteName: "True North Data Services",
    images: [{ url: "https://data.truenorthpm.xyz/og.jpg", width: 1200, height: 630, type: "image/jpeg" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={[display.variable, sans.variable, mono.variable].join(" ")}>
      <head>
        <meta property="og:title" content="True North Data Services" />
        <meta property="og:url" content="https://data.truenorthpm.xyz/" />
        <meta property="og:image" content="https://data.truenorthpm.xyz/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body>{children}</body>
    </html>
  );
}
