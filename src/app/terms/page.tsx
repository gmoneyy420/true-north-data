import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { LegalArticle } from "@/components/LegalArticle";
import { SiteShell } from "@/components/SiteShell";
import { CONTACT_EMAIL } from "@/lib/packs";

export const metadata: Metadata = pageMetadata("/terms/", "Read the Terms of Service and commercial data license for True North Contractor Intelligence roofing storm leads, aerial roof measurement, and construction estimating.");

export default function TermsPage() {
  return (
    <SiteShell>
      <LegalArticle eyebrow="Legal" title="Terms of Service & Commercial Data License">
        <p>
          These terms govern purchases and use of the services, datasets, and custom data work from True North Contractor Intelligence, serving customers across All 50 States, based in Eau Claire, WI. Contact:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
        <h2>Current Plans and Services</h2>
        <ul>
          <li>
            <strong>Pro Edition — $9.99/mo.</strong> Our monthly subscription unlocks everything across
            All 50 States. The service is supported by paid/sponsored ads.
          </li>
          <li>
            <strong>Skip-Trace Credit Packs.</strong> These are optional one-time purchases, separate
            from the Pro Edition subscription: 50 matched leads for $9.99 or 100 matched leads for
            $14.99. Misses are free — no credit is deducted when no match is found. Credits never expire.
          </li>
          <li>
            <strong>Bid &amp; Proposal Estimator.</strong> The Bid &amp; Proposal Estimator is 100% free.
            No paid plan or API key is required.
          </li>
          <li>
            <strong>Free daily lookups.</strong> Signed-in free users get 3 free lookups per day. These
            lookups show the customer/owner name and address only; no phone number or email is included.
          </li>
        </ul>
        <h2>No Refunds — All Sales Are Final</h2>
        <p>
          <strong>All sales are final. No refunds.</strong> All completed purchases and subscription
          charges, including the $9.99/mo Pro Edition subscription and one-time Skip-Trace Credit Packs
          ($9.99 for 50 matched leads and $14.99 for 100 matched leads), are final and non-refundable.
          True North Contractor Intelligence does not issue full, partial, or prorated refunds, including
          for unused subscription time or unused credits.
        </p>
        <p>
          Pro Edition subscribers may cancel anytime before the next billing cycle to stop future
          renewals. Unmatched skip-trace lookups do not deduct a credit, and credits never expire.
          No refunds are given on any completed charge. See our{" "}
          <a href="/refunds/">Refund &amp; Cancellation Policy</a>.
        </p>
        <h2>Internal Business Use License</h2>
        <p>
          Data accessed through Pro Edition, Skip-Trace Credit Packs, and free daily lookups is licensed
          for your internal business use. You may use
          those records to research markets, qualify opportunities, and support your own outreach and
          analysis.
        </p>
        <h2>No resale or redistribution under the internal-use license</h2>
        <p>
          Under the Internal Business Use License, you may not resell, republish, sublicense, or
          redistribute the files, extracts, or a substantial portion of the records, whether raw or
          reformatted.
        </p>
        <h2>Broker / Enterprise OEM License</h2>
        <p>
          Commercial Redistribution / OEM Resale Rights are granted exclusively under a separate signed
          Broker / Enterprise OEM License Agreement. Those rights are not included with Pro Edition,
          Skip-Trace Credit Packs, or free daily lookups.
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
          Pro Edition and Skip-Trace Credit Packs may be purchased through their published Stripe
          checkout links. Custom data work is quoted before work begins. Delivery timing is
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
