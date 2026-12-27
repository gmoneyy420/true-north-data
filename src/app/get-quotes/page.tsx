import type { Metadata } from "next";
import { QuoteRequestForm } from "@/components/QuoteRequestForm";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Get Free Home Service Quotes | True North Data Services",
  description:
    "Get matched with local pros for roofing, siding, windows, HVAC, solar, remodel, landscaping, and snow service. Free quotes in minutes.",
  alternates: { canonical: "https://truenorthdata.pro/get-quotes/" },
};

export default function GetQuotesPage() {
  return (
    <SiteShell>
      <section className="section quote-hero">
        <div className="section-heading">
          <p className="eyebrow">For homeowners · WI · MN · IA</p>
          <h1>Get Matched With Local Pros — Free Quotes in Minutes</h1>
          <p>
            Tell us what you need — roofing &amp; exteriors, siding and windows, HVAC, solar, flooring
            &amp; remodel, or landscaping &amp; snow — and we&apos;ll match your request with a local pro.
          </p>
        </div>
        <QuoteRequestForm />
      </section>
    </SiteShell>
  );
}
