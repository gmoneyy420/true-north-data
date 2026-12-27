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

const title = "Homeowner Leads & Consumer Intent Data | True North Data Services";
const description =
  "Exclusive opt-in homeowner quote leads for roofing, exteriors, HVAC, solar, and remodel contractors, plus weekly residential permit, recent homebuyer, and new-mover intent lists for Wisconsin, Minnesota, and Iowa. Commercial parcel data available as an add-on.";
const previewImage = {
  url: "https://truenorthdata.pro/og-image.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "True North Data Services — Homeowner leads and intent data",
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
    <html lang="en" className={[display.variable, sans.variable, mono.variable].join(" ")}>
      <head>
        <meta name="theme-color" content="#000000" />
      </head>
      <body>{children}</body>
    </html>
  );
}
