import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { LegalArticle } from "@/components/LegalArticle";
import { SiteShell } from "@/components/SiteShell";
import { CONTACT_EMAIL } from "@/lib/packs";

export const metadata: Metadata = pageMetadata("/refunds/", "Learn about cancellation and refunds for Contractor Intelligence monthly subscriptions for contractor storm leads and roofing and construction tools.");

export default function RefundsPage() {
  return (
    <SiteShell>
      <LegalArticle eyebrow="Legal" title="Refund & Cancellation Policy">
        <p>
          True North Contractor Intelligence serves Wisconsin, including Eau Claire, WI. Billing questions can be
          sent to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
        <h2>Subscriptions</h2>
        <p>
          Monthly packs, including Single County / City and Statewide Monthly, can be canceled anytime.
          Cancel through the Stripe billing portal linked from your receipt, or email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will cancel the subscription.
          Cancellation stops future renewals. Access already delivered for the current paid period remains
          available through that period.
        </p>
        <h2>One-time snapshots</h2>
        <p>
          The Statewide Commercial Parcels Snapshot includes a 7-day data-quality guarantee. If the
          delivered file is incomplete relative to the published pack description, or cannot be opened as
          a CSV, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> within 7 days of delivery
          and we will correct the file or refund the purchase.
        </p>
        <h2>Custom work</h2>
        <p>
          Custom data pulls and enrichment are quoted before work starts. Refunds for custom work follow
          the written quote for that project.
        </p>
      </LegalArticle>
    </SiteShell>
  );
}
