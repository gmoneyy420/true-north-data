import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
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
    "True North Data Services sells ready-to-buy Upper Midwest commercial datasets for Wisconsin, Minnesota, and Iowa, and builds custom data pulls, list enrichment, and automated pipelines on request.",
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
        <meta name="theme-color" content="#0B1F3A" />
      </head>
      <body>{children}</body>
    </html>
  );
}
