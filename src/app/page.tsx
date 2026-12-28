import { CatalogJsonLd } from "@/components/CatalogJsonLd";
import { DataPacks } from "@/components/DataPacks";
import { McpConnector } from "@/components/McpConnector";
import { MediaPricing } from "@/components/MediaPricing";
import { SamplePreview } from "@/components/SamplePreview";
import { SiteShell } from "@/components/SiteShell";
import { TriggerCatalog } from "@/components/TriggerCatalog";
import { WaitlistForm } from "@/components/WaitlistForm";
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
            Contractor Trigger Lists, Stacked and Ready to Work
          </h1>
          <p className="mp-hero-sub">
            Verified owner names and triggered property addresses — recent storm-hit homes, new movers, and residential building permits across all 50 states and DC — built for direct mail, door-knocking, and Custom Audience ads on Meta and Google. No consumer phone numbers. Monthly subscriptions from $31.20/mo.
          </p>
          <div className="mp-pills">
            <a className="mp-pill mp-pill-amber" href="#trigger-lists">
              <i aria-hidden="true" /> Monthly plans from <strong>$31.20/mo</strong>
            </a>
            <a className="mp-pill mp-pill-cyan" href="#trigger-national-50-state">
              <i aria-hidden="true" /> National 50-State <strong>$239.20/mo</strong>
            </a>
          </div>
          <div className="mp-hero-actions">
            <a className="mp-btn mp-btn-primary" href="#lead-packs">
              View Data Plans
            </a>
            <a className="mp-btn mp-btn-ghost" href="#commercial">
              Commercial Add-Ons
            </a>
          </div>
        </div>
        <p className="mp-hero-foot">
          <span>TrueNorthData.pro</span>
          <span className="mp-sep" aria-hidden="true" />
          <span>All 50 States + DC</span>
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
            <span>Nationwide Coverage</span>
            All 50 States + DC · 33,642 US ZIP codes · 3,125 counties
          </p>
        </div>
        <p className="mp-signals-foot">
          <span>
            Secondary add-on: <strong>333,598</strong> WI/MN/IA commercial parcels
          </span>
          <a href="#commercial">TrueNorthData.pro</a>
        </p>
      </section>

      <McpConnector />

      <TriggerCatalog />

      <MediaPricing />

      <section className="section" id="how-it-works">
        <div className="section-heading">
          <p className="eyebrow">How delivery works</p>
          <h2>Monday feeds, filtered to the area you paid for.</h2>
        </div>
        <div className="card-grid three">
          <article className="glass info-card">
            <p className="panel-kicker">01 · Choose your plan</p>
            <h3>Weekly feed or 30-day snapshot</h3>
            <p>
              Pick Single Metro Weekly at $31.20/mo, Multi-Region Weekly at $119.20/mo, or National 50-State Weekly at $239.20/mo. All three are monthly subscriptions, on sale at 20% off. Every plan carries the stacked contractor triggers —
              Aging-Roof, Aging HVAC &amp; Water Heater, City Code Violations &amp; Citations, Long-Tenure
              20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale &amp; Estate Transfers, and Commercial
              New-Business &amp; Occupancy Permits, including the Milwaukee WI, Madison / Dane County WI, and Cedar Rapids IA
              expansions — plus AI MCP Connector access. Checkout asks for the county, metro, or state you want.
            </p>
          </article>
          <article className="glass info-card">
            <p className="panel-kicker">02 · Exact area filter</p>
            <h3>Only the area entered at checkout</h3>
            <p>
              Each CSV is filtered to the exact county, metro, or state named at checkout, so you receive
              the area you paid for.
            </p>
          </article>
          <article className="glass info-card">
            <p className="panel-kicker">03 · Monday delivery</p>
            <h3>Emailed every Monday morning</h3>
            <p>
              Weekly feeds arrive every Monday morning with residential permits, recent homebuyers and
              new movers, NOAA-matched hail and wind-hit homeowners, and the new stacked triggers: aging
              roofs, aging HVAC and water heaters, code violations, long-tenure owners, tax-delinquent
              properties, foreclosure and estate transfers, and commercial new-business and occupancy
              permits. The snapshot is a one-time CSV.
            </p>
          </article>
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

      <section className="section contact-strip waitlist-contact" id="contact">
        <div>
          <p className="eyebrow">County waitlist &amp; custom areas</p>
          <h2>Join the county waitlist or ask for a custom homeowner data feed.</h2>
          <p>
            Exclusive 1-to-1 homeowner quote requests are early access only. Tell us your county and trade
            and we will follow up by email.
          </p>
        </div>
        <WaitlistForm />
      </section>
    </SiteShell>
  );
}
