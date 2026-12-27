"use client";

import { useEffect, useState } from "react";
import { LegalArticle } from "@/components/LegalArticle";
import { CONTACT_EMAIL, thankYouPack } from "@/lib/packs";

export function ThankYouContent() {
  const [pack, setPack] = useState<string | undefined>(undefined);

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("pack") ?? undefined;
    setPack(value);
  }, []);

  const selected = thankYouPack(pack);

  return (
    <LegalArticle
      eyebrow="Order received"
      title={selected ? `Thank you. Your ${selected.name} order is confirmed.` : "Thank you. Your order is confirmed."}
    >
      {selected ? (
        <p>
          {selected.name} ({selected.price}). {selected.delivery}
        </p>
      ) : (
        <p>
          We received your True North Data Services order. A CSV download link is emailed within 1
          business day, or immediately when automated fulfillment is available for that pack.
        </p>
      )}
      <p>
        Keep your Stripe receipt. If you need to add a county, filter, or delivery note, write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      {selected?.kind === "lead" ? (
        <p>
          Quote leads are exclusive and come only from homeowners who opted in and consented to be
          contacted. Delivery happens as requests arrive in your chosen area.
        </p>
      ) : null}
      {selected?.kind === "commercial-snapshot" || pack === "snapshot" ? (
        <p>
          The snapshot includes a 7-day data-quality guarantee. See the{" "}
          <a href="/refunds">Refund & Cancellation Policy</a> for details.
        </p>
      ) : (
        <p>
          Subscriptions can be canceled anytime. See the <a href="/refunds">Refund & Cancellation Policy</a>{" "}
          for details.
        </p>
      )}
      <p>
        <a className="btn btn-gold" href="/#lead-packs">
          Return to the catalog
        </a>
      </p>
    </LegalArticle>
  );
}
