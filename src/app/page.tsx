import { HomeFaq } from "@/components/HomeFaq";
import { TrueNorthEmblem } from "@/components/TrueNorthEmblem";
import { MultiTradeEstimator } from "@/components/MultiTradeEstimator";
import { TriggerSignalsMap } from "@/components/TriggerSignalsMap";
import { CatalogJsonLd } from "@/components/CatalogJsonLd";
import { McpConnector } from "@/components/McpConnector";
import { MediaPricing } from "@/components/MediaPricing";
import { SiteShell } from "@/components/SiteShell";
import { WaitlistForm } from "@/components/WaitlistForm";
import { SponsoredBanner } from "@/components/SponsoredBanner";
import { CONTACT_EMAIL } from "@/lib/packs";

export default async function HomePage() {
  return (
    <SiteShell>
      <CatalogJsonLd />
      <section className="mp-hero">
        <div className="mp-hero-map" aria-hidden="true" />
        <div className="mp-hero-inner">
          <div className="mp-hero-brand">
            <TrueNorthEmblem className="mp-hero-compass" />
            <div className="mp-hero-brand-text">
              <p className="mp-hero-wordmark">True North</p>
              <p className="mp-hero-wordmark-sub">Contractor Intelligence</p>
            </div>
          </div>
          <h1 className="mp-hero-title">
            <span className="mp-hero-line">The All-In-One</span>
            <span className="mp-hero-line">Data + Lead</span>
            <span className="mp-hero-line">Platform For</span>
            <span className="mp-hero-line mp-hero-gold">Contractors</span>
          </h1>
          <p className="mp-hero-tagline">Built for contractors, estimators, remodelers, storm pros &amp; real estate investors—anyone pricing a construction bid or sourcing property leads.</p>
          <p className="claim-callout claim-callout-hero">Contractor Intelligence turns every roof into a claim-ready package. Upload jobsite photos, get instant square footage, and generate a clean, line-item estimate that separates storm damage from wear and tear, so adjusters see exactly what you see.</p>
          <p className="mp-hero-sub">
            Verified owner names and triggered property addresses — recent storm-hit homes, new movers, residential building permits, and GPS &amp; aerial roof imaging that flags bad, damaged, worn, or aging roofs at exact GPS property coordinates, across all 50 US states — built for direct mail, door-knocking, and Custom Audience ads on Meta and Google. No consumer phone numbers. Monthly subscriptions from $19.99/mo.
          </p>
          <div className="aerial-callout aerial-callout-hero">
            <h2>Aerial Roof Imaging &amp; Overhead Satellite Measurement</h2>
            <p>Look up any property by address or GPS coordinates, view the overhead satellite image, and trace the roof edges to measure square footage — built right into Contractor Intelligence's Estimates tab.</p>
          </div>
          <div className="mp-hero-actions">
            <a className="mp-btn mp-btn-primary" href="#plans">
              View Data Plans
            </a>
            <a className="mp-btn mp-btn-ghost" href="#aerial-roof-imaging">
              Explore Aerial Measurement
            </a>
          </div>
        </div>
        <p className="mp-hero-foot">
          <span>TrueNorthData.pro</span>
          <span className="mp-sep" aria-hidden="true" />
          <span>All 50 States</span>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </section>

      <section className="mp-signals" id="signals" aria-label="Nationwide storm-chaser and homeowner signals">
        <div className="mp-signals-map" aria-hidden="true" />
        <div className="mp-signals-inner">
          <h2>
            Nationwide
            <br />
            Storm-Chaser &amp;
            <br />
            Homeowner Signals.
          </h2>
          <p className="mp-signals-sub">
            Storm-tracked hail &amp; wind corridors, verified residential permit activity, recent homebuyer
            sales, GPS &amp; aerial roof imaging that detects bad, damaged, worn, or aging roofs, and homeowner intelligence ready for outreach.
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
              <p className="mp-signal-value">47,044</p>
            </article>
            <article className="mp-signal mp-signal-cyan">
              <div>
                <p className="mp-signal-label">Residential Homeowner Records</p>
                <p className="mp-signal-detail">Clean CSV &amp; Parquet exports · Instant Stripe checkout</p>
              </div>
              <p className="mp-signal-value">64,197</p>
            </article>
          </div>
          <p className="mp-footprint">
            <span>Nationwide Coverage</span>
            All 50 States · 33,642 US ZIP codes · 3,125 counties
          </p>
        </div>
      </section>

      <section className="section aerial-feature-section" id="aerial-roof-imaging" aria-labelledby="aerial-roof-title">
        <div className="section-heading">
          <p className="eyebrow">Key feature · Included in both monthly plans</p>
          <h2 id="aerial-roof-title">Aerial Roof Imaging &amp; Overhead Satellite Measurement</h2>
          <p>Look up any property by address or GPS coordinates, view the overhead satellite image, and trace the roof edges to measure square footage — built right into Contractor Intelligence's Estimates tab.</p>
        </div>
        <div className="card-grid three">
          <article className="glass info-card">
            <p className="panel-kicker">01 · Find the property</p>
            <h3>Address or GPS lookup</h3>
            <p>Enter a street address or GPS coordinates in Contractor Intelligence's Estimates tab to find the property.</p>
          </article>
          <article className="glass info-card">
            <p className="panel-kicker">02 · See the roof</p>
            <h3>Overhead satellite view</h3>
            <p>View the roof from above with aerial roof imaging across all 50 US states.</p>
          </article>
          <article className="glass info-card">
            <p className="panel-kicker">03 · Measure the roof</p>
            <h3>Trace to measure square footage</h3>
            <p>Trace the roof edges on the image to measure roof square footage, then pair your measurement with jobsite photos for a line-item estimate.</p>
          </article>
        </div>
      </section>

      <McpConnector />

      <TriggerSignalsMap />

      <SponsoredBanner id="tnds-ad-slot-mid" />

      <MediaPricing />

      <MultiTradeEstimator />

      <section className="section" id="how-it-works">
        <div className="section-heading">
          <p className="eyebrow">How delivery works</p>
          <h2>Monday feeds, filtered to the area you paid for.</h2>
        </div>
        <div className="card-grid three">
          <article className="glass info-card">
            <p className="panel-kicker">01 · Choose your plan</p>
            <h3>Choose a monthly plan</h3>
            <p>
              Pick All 50 States Weekly at $19.99/mo with 100 full previews, or Enterprise Weekly at $39.99/mo with unlimited full previews and a 100% ad-free experience. Both are monthly subscriptions. Every plan carries the stacked contractor triggers —
              Aging-Roof, GPS &amp; Aerial Roof Imaging for Bad, Damaged, Worn &amp; Aging Roofs, Aging HVAC &amp; Water Heater, City Code Violations &amp; Citations, Long-Tenure
              20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale &amp; Estate Transfers, and Commercial
              New-Business &amp; Occupancy Permits — plus AI MCP Connector access. Checkout asks for the county, city, or state you want.
            </p>
          </article>
          <article className="glass info-card">
            <p className="panel-kicker">02 · Exact area filter</p>
            <h3>Only the area entered at checkout</h3>
            <p>
              Each CSV is filtered to the exact county, city, or state named at checkout, so you receive
              the area you paid for.
            </p>
          </article>
          <article className="glass info-card">
            <p className="panel-kicker">03 · Monday delivery</p>
            <h3>Emailed every Monday morning</h3>
            <p>
              Weekly feeds arrive every Monday morning with residential permits, recent homebuyers and
              new movers, NOAA-matched hail and wind-hit homeowners, and the new stacked triggers: aging
              roofs, GPS &amp; aerial roof imaging for bad, damaged, worn, or aging roofs pinned to exact GPS
              property coordinates, aging HVAC and water heaters, code violations, long-tenure owners, tax-delinquent
              properties, foreclosure and estate transfers, and commercial new-business and occupancy
              permits.
            </p>
          </article>
        </div>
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
      <HomeFaq />

      <SponsoredBanner id="tnds-ad-slot-footer" />
    </SiteShell>
  );
}
