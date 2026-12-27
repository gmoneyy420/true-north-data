import { CatalogJsonLd } from "@/components/CatalogJsonLd";
import { DataPacks } from "@/components/DataPacks";
import { OrbitalGlobe } from "@/components/OrbitalGlobe";
import { SamplePreview } from "@/components/SamplePreview";
import { SiteShell } from "@/components/SiteShell";
import { loadParcelSamples } from "@/lib/loadData";
import { CONTACT_EMAIL, stripeCheckoutUrl } from "@/lib/packs";

const metrics = [
  { value: "333,598", label: "Commercial Parcels", detail: "WI · MN · IA" },
  { value: "112", label: "Counties (WI / MN / IA)", detail: "72 · 35 · 5" },
  { value: "12,200", label: "Twin Cities Permits", detail: "Minneapolis & St. Paul" },
  { value: "2,800+", label: "IA New LLCs", detail: "Recent 30-day formations" },
];

export default async function HomePage() {
  const samples = await loadParcelSamples();
  const bundleCheckout = stripeCheckoutUrl("upper-midwest-bundle");

  return (
    <SiteShell>
      <CatalogJsonLd />
      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">True North Data Services // WI · MN · IA</p>
            <h1>Upper Midwest commercial data.</h1>
            <p className="lede">
              333,598 unmasked commercial parcels across Wisconsin, Minnesota, and Iowa. Minneapolis
              and St. Paul commercial permits, Eau Claire County WI permits, and weekly Iowa LLC
              filings. Instant Stripe checkout.
            </p>
            <div className="hero-actions">
              {bundleCheckout ? (
                <a className="btn btn-gold" href={bundleCheckout} target="_blank" rel="noopener noreferrer">
                  Subscribe — 3-State Pro $299/mo
                </a>
              ) : (
                <a className="btn btn-gold" href="#datasets">
                  Subscribe — 3-State Pro $299/mo
                </a>
              )}
              <a className="btn btn-glass" href="#preview">
                See free sample
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <OrbitalGlobe />
          </div>
        </div>
      </section>

      <section className="metrics" aria-label="Coverage metrics">
        {metrics.map((metric) => (
          <article className="glass stat-card" key={metric.label}>
            <p className="stat-value">{metric.value}</p>
            <p className="stat-label">{metric.label}</p>
            <p className="stat-detail">{metric.detail}</p>
          </article>
        ))}
      </section>

      <section className="section" id="preview">
        <div className="section-heading">
          <p className="eyebrow">Free sample</p>
          <h2>Preview commercial parcels by state.</h2>
          <p>
            Unmasked owner, site, class, and assessed-value fields from the Wisconsin, Minnesota, and
            Iowa commercial parcel files. Switch tabs to inspect each state, then unlock the matching
            monthly pack.
          </p>
        </div>
        <SamplePreview samples={samples} />
      </section>

      <section className="section" id="datasets">
        <div className="section-heading">
          <p className="eyebrow">Datasets</p>
          <h2>Choose your pack.</h2>
          <p>
            Minnesota packs include 12,200 Minneapolis and St. Paul commercial permits. Wisconsin
            building permits currently cover Eau Claire County, with additional counties added on
            request.
          </p>
        </div>
        <DataPacks />
      </section>

      <section className="section coverage-clean" id="coverage">
        <div className="section-heading">
          <p className="eyebrow">Coverage</p>
          <h2>Wisconsin, Minnesota &amp; Iowa.</h2>
        </div>
        <figure className="map-figure coverage-figure">
          <img
            src="/upper-midwest-telemetry-map.png"
            alt="Telemetry map of 333,598 unmasked commercial parcels across Wisconsin, Minnesota, and Iowa"
            width={1600}
            height={900}
            loading="lazy"
          />
          <figcaption className="coord-badge">
            <span className="coord-dot" aria-hidden="true" />
            333,598 UNMASKED COMMERCIAL PARCELS // WI · MN · IA
          </figcaption>
        </figure>
      </section>

      <section className="section contact-strip" id="contact">
        <div>
          <p className="eyebrow">Custom Slices &amp; Enterprise</p>
          <h2>Need a specific county, vertical, or custom pull?</h2>
        </div>
        <a className="btn btn-gold" href={`mailto:${CONTACT_EMAIL}?subject=Custom%20data%20request`}>
          Email {CONTACT_EMAIL}
        </a>
      </section>
    </SiteShell>
  );
}
