import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { LegalArticle } from "@/components/LegalArticle";
import { SiteShell } from "@/components/SiteShell";
import { CONTACT_EMAIL } from "@/lib/packs";

export const metadata: Metadata = pageMetadata("/privacy/", "Read how True North Contractor Intelligence collects, uses, and protects order and contact information for Contractor Intelligence across All 50 US States.");

export default function PrivacyPage() {
  return (
    <SiteShell>
      <LegalArticle eyebrow="Legal" title="Privacy Policy">
        <p>
          True North Contractor Intelligence serves Wisconsin, including Eau Claire, WI. Questions about this policy
          can be sent to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
        <h2>Information we collect</h2>
        <p>
          The homeowner quote request form collects the details you enter, such as name, phone, email,
          ZIP code or city, service needed, timeline, notes, and your consent choice, and sends them to
          sales@truenorthdata.pro through our form delivery provider. Other contact requests prepare an
          email to sales@truenorthdata.pro. Stripe processes payment details when you use Stripe
          checkout. True North Contractor Intelligence does not receive full card numbers.
        </p>
        <h2>How we use it</h2>
        <p>
          We use form details to fulfill orders, send invoices or download links, answer questions, and
          provide support. If you are a homeowner who submits a quote request and checks the consent box,
          your request details are shared with a matched local contractor so they can contact you about
          your quote. We do not sell the contact information of contractors who buy from us.
        </p>
        <h2>Dataset notice</h2>
        <p>
          The datasets we sell are enriched homeowner intent data from verified residential permit and
          property signals, consented quote leads, and commercial parcel, permit, and business entity
          intelligence. They can include owner or applicant names, mailing details, and property
          locations.
        </p>
        <h2>Retention and access</h2>
        <p>
          Inquiry details reach us only when you send the prepared email. We keep that email so we can
          fulfill requests and keep a delivery record. You may ask us to update or delete your contact
          details by emailing{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </LegalArticle>
    </SiteShell>
  );
}
