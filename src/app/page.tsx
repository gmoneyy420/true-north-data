import { CatalogJsonLd } from "@/components/CatalogJsonLd";
import { DataPacks } from "@/components/DataPacks";
import { HomeownerSamplePreview } from "@/components/HomeownerSamplePreview";
import { MediaPricing } from "@/components/MediaPricing";
import { SamplePreview } from "@/components/SamplePreview";
import { SiteShell } from "@/components/SiteShell";
import { loadParcelSamples } from "@/lib/loadData";
import { CONTACT_EMAIL } from "@/lib/packs";

export default async function HomePage() {
  const samples = await loadParcelSamples();

  return (
    <SiteShell>
      <CatalogJsonLd />
      <section className="mp-hero">
        <div className="mp-hero-map" aria-hidden="true" />
        <div className="mp-hero-inner">
          <h1>
            Reach
            <br />
            Homeowners
            <br />
            Ready to Hire.
          </h1>
          <p className="mp-hero-sub">
            Exclusive opt-in quote leads, storm-chaser hail/wind alerts &amp; weekly permit signals across WI, MN &amp; IA.
          </p>
          <div className="mp-pills">
            <a className="mp-pill mp-pill-cyan" href="#lead-packs">
              <i aria-hidden="true" /> Leads from <strong>$34.90</strong>
            </a>
            <a className="mp-pill mp-pill-amber" href="#trigger-lists">
              <i aria-hidden="true" /> Intent from <strong>$29/mo</strong>
            </a>
          </div>
          <div className="mp-hero-actions">
            <a className="mp-btn mp-btn-primary" href="#lead-packs">
              View Pricing
            </a>
            <a className="mp-btn mp-btn-ghost" href="#preview">
              Sample Preview
            </a>
            <a className="mp-btn mp-btn-ghost" href="/get-quotes/">
              Homeowners: Request a Quote
            </a>
          </div>
        </div>
        <p className="mp-hero-foot">
          <span>TrueNorthData.pro</span>
          <span className="mp-sep" aria-hidden="true" />
          <span>WI · MN · IA</span>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </section>

      <section className="mp-signals" id="signals" aria-label="Upper Midwest storm-chaser and homeowner signals">
        <div className="mp-signals-map" aria-hidden="true" />
        <div className="mp-signals-inner">
          <h2>
            Upper Midwest
            <br />
            Storm-Chaser &amp;
            <br />
            Homeowner Signals.
          </h2>
          <p className="mp-signals-sub">
            Storm-tracked hail &amp; wind corridors, verified residential permit activity, recent homebuyer
            sales, and homeowner intelligence ready for outreach.
          </p>
          <div className="mp-signal-bars">
            <article className="mp-signal mp-signal-cyan">
              <div>
                <p className="mp-signal-label">Residential Permits</p>
                <p className="mp-signal-detail">42,196 Minneapolis MN · 930 Eau Claire County WI</p>
              </div>
              <p className="mp-signal-value">43,126</p>
            </article>
            <article className="mp-signal mp-signal-amber">
              <div>
                <p className="mp-signal-label">Recent Homebuyer Sales</p>
                <p className="mp-signal-detail">Eau Claire &amp; Chippewa Counties, WI</p>
              </div>
              <p className="mp-signal-value">529</p>
            </article>
            <article className="mp-signal mp-signal-amber">
              <div>
                <p className="mp-signal-label">Storm-Chaser Hail &amp; Wind Tracking</p>
                <p className="mp-signal-detail">
                  4,214 WI, MN &amp; IA storm events · 256 counties · 3-mi radius, Eau Claire &amp; Chippewa homeowners
                </p>
              </div>
              <p className="mp-signal-value">47,048</p>
            </article>
            <article className="mp-signal mp-signal-cyan">
              <div>
                <p className="mp-signal-label">Residential Homeowner Records</p>
                <p className="mp-signal-detail">Clean CSV &amp; Parquet exports · Instant Stripe checkout</p>
              </div>
              <p className="mp-signal-value">64,201</p>
            </article>
          </div>
          <p className="mp-footprint">
            <span>Live Regional Footprint</span>
            Wisconsin · Minnesota · Iowa
          </p>
        </div>
        <p className="mp-signals-foot">
          <span>
            Secondary add-on: <strong>333,598</strong> WI/MN/IA commercial parcels
          </span>
          <a href="#commercial">TrueNorthData.pro</a>
        </p>
      </section>

      <MediaPricing />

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
