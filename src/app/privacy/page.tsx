import type { Metadata } from "next";
import { LegalArticle } from "@/components/LegalArticle";
import { SiteShell } from "@/components/SiteShell";
import { CONTACT_EMAIL } from "@/lib/packs";

export const metadata: Metadata = {
  title: "Privacy Policy | True North Data Services",
  description: "How True North Data Services handles order and contact form details.",
};

export default function PrivacyPage() {
  return (
    <SiteShell>
      <LegalArticle eyebrow="Legal" title="Privacy Policy">
        <p>
          True North Data Services serves Wisconsin, including Eau Claire, WI. Questions about this policy
          can be sent to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
        <h2>Information we collect</h2>
        <p>
          Order and contact forms prepare an email to info@truenorthpm.xyz with the details you enter,
          such as name, email, company, selected pack or county, and any notes about the data you need.
          This website does not store those form submissions. Stripe processes payment details when you
          use Stripe checkout. True North Data Services does not receive full card numbers.
        </p>
        <h2>How we use it</h2>
        <p>
          We use form details to fulfill orders, send invoices or download links, answer questions, and
          provide support. We do not sell customer contact information.
        </p>
        <h2>Public-record data notice</h2>
        <p>
          The property and permit files we sell are compiled from public government records. Those records
          can include names, mailing details, and property locations that already appear in public
          sources. The free sample preview shows a limited set of those public-record rows.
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
