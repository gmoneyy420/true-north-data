"use client";

import { useEffect, useState } from "react";
import { LegalArticle } from "@/components/LegalArticle";
import { SiteShell } from "@/components/SiteShell";
import { CONTACT_EMAIL, thankYouPack } from "@/lib/packs";

export function ThankYouContent() {
  const [pack, setPack] = useState<string | undefined>(undefined);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("pack") ?? undefined;
    setPack(value);
    setReady(true);
  }, []);

  if (!ready) {
    return <div className="hq-page hq-thanks-pending" aria-hidden="true" />;
  }

  if (pack === "homeowner-quote") {
    return (
      <div className="hq-page">
        <header className="hq-header">
          <p className="hq-brand">True North Local Quote Match</p>
          <p className="hq-brand-sub">Upper Midwest Homeowner Quote Match — Wisconsin, Minnesota &amp; Iowa</p>
        </header>
        <main className="hq-main">
          <section className="hq-thanks">
            <p className="hq-kicker">Request received</p>
            <h1>Thank you. Your free quote request is in.</h1>
            <p>
              We received your project details. You will be matched with one vetted local pro in your
              county — not a list of contractors — and that one pro may contact you by phone, text, or
              email about your project.
            </p>
            <p>There is no cost and no obligation. You will not get spam calls from multiple companies.</p>
            <p>
              <a className="hq-submit hq-thanks-link" href="/get-quotes/">
                Back to the quote request
              </a>
            </p>
          </section>
        </main>
        <footer className="hq-footer">
          <p>True North Local Quote Match · Wisconsin, Minnesota &amp; Iowa</p>
          <a className="footer-opt-out" href="/#opt-out">Opt Out / Remove My Info</a>
        </footer>
      </div>
    );
  }

  const selected = thankYouPack(pack);

  return (
    <SiteShell>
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
            We received your True North Contractor Intelligence order. A CSV download link is emailed within 1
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
    </SiteShell>
  );
}
