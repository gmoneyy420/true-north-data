import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { LegalArticle } from "@/components/LegalArticle";
import { SiteShell } from "@/components/SiteShell";
import { CONTACT_EMAIL } from "@/lib/packs";

export const metadata: Metadata = pageMetadata("/refunds/", "No refunds — all sales are final for True North Contractor Intelligence. Read how to cancel a Pro Edition subscription to stop future renewals.");

const EMAIL = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export default function RefundsPage() {
  return (
    <SiteShell>
      <LegalArticle eyebrow="Legal" title="Refund & Cancellation Policy">
        <p>
          True North Contractor Intelligence serves customers across All 50 States. Billing questions can be
          sent to {EMAIL}.
        </p>
        <h2>No Refunds — All Sales Are Final</h2>
        <p>
          <strong>All sales are final. No refunds.</strong> All completed purchases and subscription
          charges, including the $9.99/mo Pro Edition subscription and one-time Skip-Trace Credit Packs
          ($9.99 for 50 matched leads and $14.99 for 100 matched leads), are final and non-refundable.
          True North Contractor Intelligence does not issue full, partial, or prorated refunds, including
          for unused subscription time or unused credits.
        </p>
        <h2>Pro Edition — $9.99/mo</h2>
        <p>
          Pro Edition is a monthly subscription. You may cancel anytime before your next billing cycle
          to stop future renewals.
          Cancel through the Stripe billing portal linked from your receipt, or email{" "}
          {EMAIL} and we will cancel the subscription.
          Cancellation does not refund any completed charge. Access for the current paid period remains
          available through the end of that period.
        </p>
        <h2>Skip-Trace Credit Packs</h2>
        <p>
          Skip-Trace Credit Packs are one-time purchases: $9.99 for 50 matched leads or $14.99 for
          100 matched leads. Unmatched skip-trace lookups do not deduct a credit, and credits never
          expire. No refunds are given on any completed charge for a credit pack, including for unused
          credits.
        </p>
        <h2>Free Services</h2>
        <ul>
          <li>
            <strong>Bid &amp; Proposal Estimator.</strong> The Bid &amp; Proposal Estimator is 100% free.
            No paid plan or API key is required.
          </li>
          <li>
            <strong>Free daily lookups.</strong> Signed-in free users get 3 free lookups per day. These
            lookups show the customer/owner name and address only; no phone number or email is included.
          </li>
        </ul>
      </LegalArticle>
    </SiteShell>
  );
}
