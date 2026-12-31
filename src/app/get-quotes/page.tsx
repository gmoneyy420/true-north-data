import type { Metadata } from "next";
import { SponsoredBanner } from "@/components/SponsoredBanner";
import { SiteFooter } from "@/components/SiteFooter";

const DESTINATION = "https://www.truenorthpm.xyz/get-quotes/";

export const metadata: Metadata = {
  title: "Redirecting…",
  robots: { index: false, follow: true },
  alternates: { canonical: DESTINATION },
};

export default function GetQuotesPage() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${DESTINATION}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace("${DESTINATION}" + window.location.search + window.location.hash);`,
        }}
      />
      <main>
        <p>
          This page has moved. <a href={DESTINATION}>Continue to the free local quote match</a>.
        </p>
      </main>
      <SponsoredBanner />
      <SiteFooter />
    </>
  );
}
