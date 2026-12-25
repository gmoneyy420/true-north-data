import type { Metadata } from "next";
import { LegalArticle } from "@/components/LegalArticle";
import { SiteShell } from "@/components/SiteShell";
import { CONTACT_EMAIL } from "@/lib/packs";

export const metadata: Metadata = {
  title: "Terms of Service | True North Data Services",
  description: "Terms of Service and Commercial Data License for True North Data Services.",
};

export default function TermsPage() {
  return (
    <SiteShell>
      <LegalArticle eyebrow="Legal" title="Terms of Service & Commercial Data License">
        <p>
          These terms govern purchases and use of datasets and custom data work from True North Data
          Services, serving Wisconsin, including Eau Claire, WI. Contact:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
        <h2>Internal Business Use License</h2>
        <p>
          The $49 Single County / Metro pack, the $199 Statewide Monthly pack, and the $149 Statewide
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
        <h2>Public-record informational disclaimer</h2>
        <p>
          The datasets are compiled from public government records and are provided for informational
          purposes only. They are not a consumer report, credit report, or legal opinion. Source fields
          may be blank, delayed, or incomplete, and True North Data Services does not guarantee that any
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
          discrimination, harassment, or any purpose that misrepresents the public-record source.
        </p>
      </LegalArticle>
    </SiteShell>
  );
}
