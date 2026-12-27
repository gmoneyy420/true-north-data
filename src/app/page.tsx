import { CatalogJsonLd } from "@/components/CatalogJsonLd";
import { ConsumerPackCards } from "@/components/ConsumerPackCards";
import { DataPacks } from "@/components/DataPacks";
import { HomeownerSamplePreview } from "@/components/HomeownerSamplePreview";
import { OrbitalGlobe } from "@/components/OrbitalGlobe";
import { SamplePreview } from "@/components/SamplePreview";
import { SiteShell } from "@/components/SiteShell";
import { LEAD_PACKS, TRIGGER_PACKS } from "@/lib/consumerPacks";
import { loadParcelSamples } from "@/lib/loadData";
import { CONTACT_EMAIL } from "@/lib/packs";

const metrics = [
  { value: "43,126", label: "Residential Permits", detail: "Minneapolis MN · Eau Claire County WI" },
  { value: "529", label: "Recent Homebuyer Sales", detail: "Eau Claire & Chippewa Counties WI" },
  { value: "64,201", label: "Residential Homeowner Records", detail: "Eau Claire & Chippewa Counties WI" },
  { value: "Opt-in", label: "Consented Quote Leads", detail: "Exclusive · delivered as requests arrive" },
];

export default async function HomePage() {
  const samples = await loadParcelSamples();

  return (
    <SiteShell>
      <CatalogJsonLd />
      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-depth" aria-hidden="true">
          <span className="hero-horizon" />
          <span className="hero-radar" />
        </div>
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">True North Data Services // Exclusive Homeowner Quote Requests</p>
            <h1>Exclusive Homeowner Quote Requests</h1>
            <p className="lede">
              Homeowners actively requesting roof, exterior, HVAC, solar, and remodel quotes — plus weekly
              residential permit, new-mover, and storm-zone intent lists for contractors in Wisconsin,
              Minnesota, and Iowa.
            </p>
            <aside className="storm-callout" aria-label="Storm-tracked homeowners">
              <p className="storm-callout-kicker">Storm-tracked · Ready-to-buy homeowners</p>
              <p className="storm-callout-copy">
                We track hail and wind storm corridors across Wisconsin and Minnesota so roofing, siding,
                window, HVAC, and exterior contractors can connect with storm-affected homeowners who are
                ready to book estimates. Storm-tracked homeowner lists are added as they are built — ask us
                about your area.
              </p>
            </aside>
            <div className="hero-actions">
              <a className="btn btn-gold" href="#lead-packs">
                Contractors: View Lead Packs &amp; Trigger Lists
              </a>
              <a className="btn btn-glass" href="/get-quotes/">
                Homeowners: Need a Roof or Home Service Quote? →
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <OrbitalGlobe />
          </div>
        </div>
      </section>

      <section className="metrics" aria-label="Verified coverage">
        {metrics.map((metric) => (
          <article className="glass stat-card" key={metric.label}>
            <p className="stat-value">{metric.value}</p>
            <p className="stat-label">{metric.label}</p>
            <p className="stat-detail">{metric.detail}</p>
          </article>
        ))}
      </section>

      <section className="section" id="lead-packs">
        <div className="section-heading">
          <p className="eyebrow">Flagship · Exclusive opt-in leads</p>
          <h2>Exclusive Opt-In Homeowner Quote Lead Packs.</h2>
          <p>
            Every quote lead comes from a homeowner who filled out our quote request form and agreed to be
            contacted. Each lead is exclusive to one contractor and includes the consented name, phone,
            email, address or ZIP, project scope, and timeline. Leads are delivered by email/CSV as
            requests arrive in the ZIP codes or counties you choose. Enter your target area and trades at
            Stripe checkout, or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> after purchase.
          </p>
        </div>
        <ConsumerPackCards packs={LEAD_PACKS} layout="lead" />
        <p className="storefront-note">
          Fulfillment note: quote leads are delivered as opted-in homeowners submit requests in your
          service area, so delivery timing depends on incoming requests. Secure checkout powered by Stripe.
        </p>
      </section>

      <section className="section" id="trigger-lists">
        <div className="section-heading">
          <p className="eyebrow">Flagship · Weekly intent lists</p>
          <h2>Weekly Homeowner Intent Trigger Lists.</h2>
          <p>
            Enriched homeowner intent data built from verified residential permit &amp; property signals:
            residential permits (roofing, HVAC, solar, remodel), recent homebuyers and new movers, and
            storm-zone homeowner lists where storm data is available for your area.
          </p>
          <p className="storm-feed-note">
            <strong>Storm-tracked, ready-to-buy homeowners:</strong> hail and wind storm corridors across
            Wisconsin and Minnesota, matched to homeowners in the storm path who are ready to book roofing,
            siding, window, HVAC, and exterior estimates. Storm-tracked lists are added to these feeds as
            they are built.
          </p>
          <p>
            <strong>Current verified coverage:</strong> 42,196 Minneapolis, MN residential permits (issued
            Jan 2025 – Dec 24, 2026); 930 Eau Claire County, WI residential permits (Jan 2025 – Nov 2026);
            529 recent homebuyer sales in Eau Claire and Chippewa Counties, WI (Oct – Nov 2026 filings);
            and 64,201 residential homeowner records for Eau Claire and Chippewa Counties, WI. Combined,
            the trigger list holds 43,655 verified records (43,126 residential permits + 529 recent
            homebuyer sales). Iowa
            residential coverage and storm-zone lists are added as they are built — ask us about your area.
          </p>
        </div>
        <ConsumerPackCards packs={TRIGGER_PACKS} />
      </section>

      <section className="section" id="preview">
        <div className="section-heading">
          <p className="eyebrow">Free sample</p>
          <h2>Preview the homeowner intent trigger list.</h2>
          <p>
            Real rows from the current trigger-list file: Minneapolis and Eau Claire County residential
            permits plus Eau Claire and Chippewa County recent homebuyer sales.
          </p>
        </div>
        <HomeownerSamplePreview />
      </section>

      <section className="section" id="how-it-works">
        <div className="section-heading">
          <p className="eyebrow">How it works &amp; compliance</p>
          <h2>Consented leads. Verified signals.</h2>
        </div>
        <div className="card-grid three">
          <article className="glass info-card">
            <p className="panel-kicker">01 · Homeowner opts in</p>
            <h3>Quote request with TCPA consent</h3>
            <p>
              Homeowners request quotes at <a href="/get-quotes/">truenorthdata.pro/get-quotes</a>. The form
              requires an explicit consent checkbox agreeing to be contacted by phone, text, or email by
              True North Data Services and matched local contractors about their request.
            </p>
          </article>
          <article className="glass info-card">
            <p className="panel-kicker">02 · Exclusive routing</p>
            <h3>Matched to one contractor</h3>
            <p>
              Each consented request is routed to a single contractor whose trade and service area match,
              and delivered by email/CSV with the homeowner&apos;s contact details and project scope.
            </p>
          </article>
          <article className="glass info-card">
            <p className="panel-kicker">03 · Weekly refresh</p>
            <h3>Verified property &amp; permit signals</h3>
            <p>
              Trigger lists are refreshed weekly from verified residential permit and property signals,
              cleaned, deduplicated, and tagged by trade category so crews can prioritize outreach.
            </p>
          </article>
        </div>
      </section>

      <section className="section homeowner-cta" id="homeowners">
        <div className="glass contact-strip-inner">
          <div>
            <p className="eyebrow">For homeowners</p>
            <h2>Need a roof or home service quote?</h2>
            <p>Get matched with local pros — free quotes in minutes.</p>
          </div>
          <a className="btn btn-gold" href="/get-quotes/">
            Get Free Quotes →
          </a>
        </div>
      </section>

      <section className="section" id="commercial">
        <details className="glass commercial-addon">
          <summary>
            <span className="eyebrow">Secondary add-on</span>
            <span className="commercial-title">Commercial Parcel &amp; LLC Data</span>
            <span className="commercial-sub">
              333,598 Upper Midwest commercial parcels across WI, MN, and IA, plus commercial permits and
              weekly Iowa LLC filings. Tap to view the 8 commercial packs.
            </span>
          </summary>
          <div className="commercial-body" id="datasets">
            <DataPacks />
            <div className="commercial-samples" id="commercial-preview">
              <h3>Commercial parcel samples by state</h3>
              <SamplePreview samples={samples} />
            </div>
          </div>
        </details>
      </section>

      <section className="section contact-strip" id="contact">
        <div>
          <p className="eyebrow">Custom areas &amp; trades</p>
          <h2>Need a specific county, trade, or custom homeowner list?</h2>
        </div>
        <a className="btn btn-gold" href={`mailto:${CONTACT_EMAIL}?subject=Homeowner%20lead%20or%20intent%20data%20request`}>
          Email {CONTACT_EMAIL}
        </a>
      </section>
    </SiteShell>
  );
}
