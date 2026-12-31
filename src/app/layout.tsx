import type { Metadata } from "next";
import { Barlow_Condensed, JetBrains_Mono, Michroma, Orbitron, Space_Grotesk } from "next/font/google";
import "./globals.css";

const condensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-condensed",
  display: "swap",
});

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

const title = "Nationwide Contractor Trigger Lists | True North Data Services";
const description =
  "Verified owner names and triggered property addresses — recent storm-hit homes, new movers, residential building permits, and GPS & aerial roof imaging that flags bad, damaged, worn, or aging roofs at exact GPS property coordinates, across all 50 states and DC — built for direct mail, door-knocking, and Custom Audience ads on Meta and Google. No consumer phone numbers. Monthly subscriptions from $9.99/mo.";
const previewImage = {
  url: "https://truenorthdata.pro/og-image.png?v=20261230-logo2",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "True North Contractor Intelligence — The all-in-one data and lead platform for contractors across all 50 states and DC",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://truenorthdata.pro"),
  title,
  description,
  alternates: { canonical: "https://truenorthdata.pro/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=20261230-logo", sizes: "48x48" },
      { url: "/images/true-north-icon.png?v=20261230-logo", type: "image/png", sizes: "256x256" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=20261230-logo", sizes: "180x180" }],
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
    <html lang="en" className={[condensed.variable, display.variable, wide.variable, sans.variable, mono.variable].join(" ")}>
      <head>
        <meta name="theme-color" content="#000000" />
      </head>
      <body>{children}</body>
    </html>
  );
}
