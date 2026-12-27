import type { Metadata } from "next";
import { JetBrains_Mono, Michroma, Orbitron, Space_Grotesk } from "next/font/google";
import "./globals.css";

const display = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const wide = Michroma({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-wide",
  display: "swap",
});

const sans = Space_Grotesk({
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

const title = "Upper Midwest Homeowner Intent & Storm-Chaser Data Feeds";
const description =
  "Ready-to-deliver Upper Midwest homeowner intent and Storm-Chaser data feeds: residential permits, recent homebuyers and new movers, and NOAA-matched hail and wind-hit homeowners for Wisconsin, Minnesota, and Iowa. Delivered every Monday morning, filtered to your county, metro, or state. Commercial parcel data available as an add-on.";
const previewImage = {
  url: "https://truenorthdata.pro/og-preview-v2.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "True North Data Services — Upper Midwest homeowner intent and Storm-Chaser data feeds",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://truenorthdata.pro"),
  title,
  description,
  alternates: { canonical: "https://truenorthdata.pro/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/images/true-north-icon.png", type: "image/png", sizes: "256x256" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title,
    description,
    url: "https://truenorthdata.pro/",
    siteName: "True North Data Services",
    type: "website",
    locale: "en_US",
    images: [previewImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [previewImage],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={[display.variable, wide.variable, sans.variable, mono.variable].join(" ")}>
      <head>
        <meta name="theme-color" content="#000000" />
      </head>
      <body>{children}</body>
    </html>
  );
}
