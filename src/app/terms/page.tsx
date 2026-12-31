import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { LegalArticle } from "@/components/LegalArticle";
import { SiteShell } from "@/components/SiteShell";
import { CONTACT_EMAIL } from "@/lib/packs";

export const metadata: Metadata = pageMetadata("/terms/", "Read the Terms of Service and commercial data license for Contractor Intelligence roofing storm leads, aerial roof measurement, and construction estimating.");

export default function TermsPage() {
  return (
    <SiteShell>
      <LegalArticle eyebrow="Legal" title="Terms of Service & Commercial Data License">
        <p>
          These terms govern purchases and use of datasets and custom data work from True North Contractor Intelligence, serving Wisconsin, including Eau Claire, WI. Contact:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
        <h2>Internal Business Use License</h2>
        <p>
          The $49 Single County / City pack, the $159 Statewide Monthly pack, and the $109 Statewide
          Commercial Parcels Snapshot are licensed for the buyer&apos;s internal business use. You may use
          those records to research markets, qualify opportunities, and support your own outreach and
          analysis.
        </p>
        <h2>No resale or redistribution on internal-use packs</h2>
        <p>
          Under the Internal Business Use License, you may not resell, republish, sublicense, or
          redistribute the files, extracts, or a substantial portion of the records, whether raw or
          reformatted.
        </p>
        <h2>Broker / Enterprise OEM License</h2>
        <p>
          Commercial Redistribution / OEM Resale Rights are granted exclusively under a separate signed
          Broker / Enterprise OEM License Agreement. Those rights are not included with the internal-use
          packs.
        </p>
        <h2>Informational disclaimer</h2>
        <p>
          The datasets are provided for informational
          purposes only. They are not a consumer report, credit report, or legal opinion. Source fields
          may be blank, delayed, or incomplete, and True North Contractor Intelligence does not guarantee that any
          record is current or error-free.
        </p>
        <h2>Orders and delivery</h2>
        <p>
          Ready-to-buy packs may be purchased by Stripe checkout when a payment link is published, or by
          invoice or access request. Custom pulls are quoted before work begins. Delivery timing is
          described on the thank-you page and in the order confirmation.
        </p>
        <h2>Acceptable use</h2>
        <p>
          You agree to use the data in compliance with applicable law and not to use it for unlawful
          discrimination, harassment, or any purpose that misrepresents the data.
        </p>
      </LegalArticle>
    </SiteShell>
  );
}
