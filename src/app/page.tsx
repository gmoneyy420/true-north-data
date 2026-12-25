import { BrokerFeed } from "@/components/BrokerFeed";
import { CountyExplorer } from "@/components/CountyExplorer";
import { DataDictionary } from "@/components/DataDictionary";
import { DataPacks } from "@/components/DataPacks";
import { PurchaseProvider } from "@/components/PurchaseProvider";
import { SamplePreview } from "@/components/SamplePreview";
import { SiteShell } from "@/components/SiteShell";
import { ContactForm } from "@/components/ContactForm";
import { loadCountySummaries, loadSampleLeads } from "@/lib/loadData";
import {
  CONTACT_EMAIL,
  PARCEL_COLUMNS,
  PERMIT_COLUMNS,
  SALE_COLUMNS,
  SAMPLE_COLUMNS,
  SUMMARY_COLUMNS,
  anyStripeCheckout,
} from "@/lib/packs";

const metrics = [
  { value: "333,598+", label: "Unmasked Commercial Parcels", detail: "Wisconsin, Minnesota & Iowa" },
  { value: "3", label: "Upper Midwest States", detail: "Wisconsin, Minnesota & Iowa" },
  { value: "12,200+", label: "Minnesota Commercial Permits", detail: "Minneapolis & St. Paul" },
  { value: "Weekly", label: "Iowa New LLC Filings", detail: "Secretary of State feed" },
];

const differentiators = [
  {
    title: "Verified Public Feeds",
    body: "Wisconsin, Minnesota, and Iowa parcel, permit, and filing records drawn from live public government sources, with unmasked owner and entity fields.",
  },
  {
    title: "Deduplicated & Ready-to-Use CSVs",
    body: "Clean files prepared for Excel and Google Sheets, with duplicate records removed before delivery.",
  },
  {
    title: "Predictable Monthly Refresh Cadence",
    body: "Statewide and county packs refresh on the 5th of each month, so your pipeline stays current.",
  },
  {
    title: "Custom County & Industry Extracts",
    body: "Need a tighter geography, property class, or industry cut? We prepare extracts around the work you actually do.",
  },
];

const services = [
  {
    title: "Property Lead Datasets",
    body: "Upper Midwest commercial parcels, permits, and new LLC filings for Wisconsin, Minnesota, and Iowa, packaged for investors, brokers, and outreach teams.",
  },
  {
    title: "Commercial Parcel Intelligence",
    body: "Statewide commercial parcel coverage with owner, class, value, and location fields ready for analysis.",
  },
  {
    title: "Custom Data Extracts",
    body: "County, metro, and industry extracts built to the fields, filters, and cadence your team needs.",
  },
  {
    title: "Data Strategy & Advisory",
    body: "Practical guidance on which public feeds to use, how to refresh them, and where the records create an edge.",
  },
  {
    title: "Analytics & Reporting",
    body: "County rollups, market snapshots, and reporting views that turn parcel and permit files into decisions.",
  },
  {
    title: "Data Engineering & Pipelines",
    body: "Repeatable pipelines that collect, clean, and deliver Upper Midwest public-record data without manual rework.",
  },
];

export default async function HomePage() {
  const [sampleRows, countyData] = await Promise.all([loadSampleLeads(), loadCountySummaries()]);
  const countyNames = countyData.counties.map((row) => row.county);
  const checkoutReady = anyStripeCheckout();

  return (
    <SiteShell>
      <PurchaseProvider counties={countyNames}>
        <section className="hero">
          <img
            className="hero-bg"
            src="/images/hero-background.png"
            alt=""
            aria-hidden="true"
            width={1280}
            height={720}
            fetchPriority="high"
          />
          <div className="hero-scrim" aria-hidden="true" />
          <div className="hero-inner">
          <div className="hero-copy">
            <div className="hero-brand">
              <img
                className="hero-lockup"
                src="/images/true-north-logo.png"
                alt="True North Data Services"
                width={763}
                height={647}
              />
              <p className="eyebrow">Commercial datasets · Parcel &amp; neighborhood intelligence</p>
            </div>
            <h1>Upper Midwest commercial data for Wisconsin, Minnesota &amp; Iowa.</h1>
            <p className="lede">
              Upper Midwest coverage: Wisconsin, Minnesota &amp; Iowa — 333,598+ unmasked commercial
              parcels, 12,200+ Minnesota commercial permits, and weekly Iowa new LLC filings. All 100%
              public records with unmasked owner and entity fields, plus custom data pulls on request.
            </p>
            <p className="lede checkout-note">
              {checkoutReady
                ? "Instant Stripe Checkout or Invoice for the Wisconsin, Minnesota, Iowa, and 3-State Upper Midwest packs."
                : "Request access or an invoice for the Upper Midwest data packs. We reply with delivery details."}
            </p>
            <div className="hero-actions">
              <a className="btn btn-gold" href="#datasets">
                Explore Datasets
              </a>
              <a className="btn btn-glass" href="#brokers">
                Brokers & OEM
              </a>
              <a className="btn btn-glass" href="#custom">
                Request Custom Data
              </a>
            </div>
          </div>
          <aside className="hero-panel glass">
            <p className="panel-kicker">Two ways to buy</p>
            <h2>Flagship packs and custom work</h2>
            <p>
              Start with a Wisconsin, Minnesota, Iowa, or 3-State Upper Midwest pack, or request a custom
              pull, enrichment, or pipeline scoped to your market.
            </p>
            <ul>
              <li>Upper Midwest 3-State Pro Bundle — $299 / mo</li>
              <li>Wisconsin Statewide Monthly — $199 / mo</li>
              <li>Minnesota Commercial Parcels + Permits — $179 / mo</li>
              <li>Iowa Commercial Parcels + Weekly New LLCs — $99 / mo</li>
              <li>One-time snapshots from $99</li>
              <li>Custom Data Pull & Enrichment — Custom Quote</li>
              <li>Broker & OEM Feed — Starting at $750 / mo</li>
            </ul>
            <a className="text-link" href="#datasets">
              Review the catalog
            </a>
          </aside>
          </div>
        </section>

        <section className="metrics" aria-label="Verified metrics">
          {metrics.map((metric) => (
            <article className="glass stat-card" key={metric.label}>
              <p className="stat-value">{metric.value}</p>
              <p className="stat-label">{metric.label}</p>
              {metric.detail ? <p className="stat-detail">{metric.detail}</p> : null}
            </article>
          ))}
        </section>

        <section className="section" id="datasets">
          <div className="section-heading">
            <p className="eyebrow">Data Catalog</p>
            <h2>Upper Midwest data packs for Wisconsin, Minnesota &amp; Iowa.</h2>
            <p>
              The featured Upper Midwest 3-State Pro Bundle covers Wisconsin, Minnesota, and Iowa in one
              monthly subscription. State packs for Wisconsin, Minnesota, and Iowa are available as
              monthly subscriptions or one-time snapshots, each under an Internal Business Use License.
              Custom Data Pulls &amp; Enrichment covers bespoke public-record work for other niches and
              regions.{" "}
              {checkoutReady
                ? "Instant Stripe Checkout or Invoice is available on each pack."
                : "Each pack is available by access request or invoice."}
            </p>
          </div>
          <DataPacks />
          <div className="spec-grid">
            <article className="glass spec-card">
              <h3>Property sales columns</h3>
              <p>Monthly recorded transfers from Wisconsin Department of Revenue Real Estate Transfer Returns.</p>
              <p className="column-list">{SALE_COLUMNS.join(", ")}</p>
            </article>
            <article className="glass spec-card">
              <h3>Commercial parcel columns</h3>
              <p>
                Upper Midwest commercial parcels across Wisconsin (72 counties), Minnesota (35 counties),
                and Iowa (5 major counties), with unmasked owner and entity fields.
              </p>
              <p className="column-list">{PARCEL_COLUMNS.join(", ")}</p>
            </article>
            <article className="glass spec-card">
              <h3>Permit and summary columns</h3>
              <p>
                Building permits currently cover Eau Claire County, with additional counties added on
                request, plus the county summary file used in the statewide packs.
              </p>
              <p className="column-list">{PERMIT_COLUMNS.join(", ")}</p>
              <p className="column-list">{SUMMARY_COLUMNS.join(", ")}</p>
            </article>
          </div>
          <p className="data-note">
            Data comes from public records across Wisconsin, Minnesota, and Iowa, including Wisconsin DOR
            Real Estate Transfer Returns, the Wisconsin Statewide Parcel Map (V12, 2026), Minnesota
            commercial parcel and permit records, Iowa commercial parcels, and Iowa Secretary of State
            new LLC filings. Sales and permits update monthly where published; parcel data follows the
            annual tax roll; Iowa new LLC filings refresh weekly on the monthly pack. Some source fields
            are blank. The data is informational only, is not a consumer report, and is not guaranteed to
            be complete. Latest successful refresh: December 23, 2026.
          </p>
        </section>

        <BrokerFeed />
        <DataDictionary />

        <section className="section" id="preview">
          <div className="section-heading">
            <p className="eyebrow">Live Data Preview</p>
            <h2>Inspect 158 real sample leads before you request a pack.</h2>
            <p>
              Search and filter the combined sample file, then download the same CSV. Sample columns:{" "}
              {SAMPLE_COLUMNS.join(", ")}.
            </p>
          </div>
          <SamplePreview rows={sampleRows} />
        </section>

        <section className="section" id="coverage">
          <div className="section-heading">
            <p className="eyebrow">Upper Midwest Coverage</p>
            <h2>Wisconsin, Minnesota &amp; Iowa — 333,598+ unmasked commercial parcels.</h2>
            <p>
              Coverage spans Wisconsin (72 counties), Minnesota (35 counties), and Iowa (5 major
              counties: Linn, Scott, Johnson, Story, and Pottawattamie), plus 12,200+ Minnesota
              commercial permits and weekly Iowa new LLC filings. All records are 100% public records
              with unmasked owner and entity fields. Search the Wisconsin county summary below for exact
              commercial parcel counts, owner totals, assessed value, and absentee-owner counts.
            </p>
          </div>
          <div className="card-grid three coverage-states">
            <article className="glass info-card">
              <p className="eyebrow">Wisconsin</p>
              <h3>72 counties</h3>
              <p>175,865 commercial parcels from WI Statewide Parcel Map V12, plus recorded property sales and Eau Claire County permits.</p>
            </article>
            <article className="glass info-card">
              <p className="eyebrow">Minnesota</p>
              <h3>35 counties</h3>
              <p>133,714 unmasked commercial parcels, plus 12,200+ Minneapolis and St. Paul commercial permits from 2025–2026.</p>
            </article>
            <article className="glass info-card">
              <p className="eyebrow">Iowa</p>
              <h3>5 major counties</h3>
              <p>24,019 unmasked commercial parcels across Linn, Scott, Johnson, Story, and Pottawattamie, plus weekly Iowa SOS new LLC filings.</p>
            </article>
          </div>
          <figure className="map-figure coverage-figure">
            <img
              src="/images/neighborhood-aerial.png"
              alt="Aerial view of a Midwest residential neighborhood with teal parcel boundaries and location pins"
              width={1280}
              height={720}
              loading="lazy"
            />
            <figcaption className="coord-badge">
              <span className="coord-dot" aria-hidden="true" />
              NEIGHBORHOOD PARCEL GRID · UPPER MIDWEST · WI · MN · IA
            </figcaption>
          </figure>
          <CountyExplorer counties={countyData.counties} statewide={countyData.statewide} />
        </section>

        <section className="section" id="why">
          <div className="section-heading">
            <p className="eyebrow">About True North</p>
            <h2>A trusted data partner for ready-made packs and custom pulls.</h2>
            <p>
              We serve real estate investors, commercial brokers, contractors, and B2B teams who need
              clean commercial datasets now, or a custom pull and enrichment workflow built around their
              niche and region. Coverage: Upper Midwest — Wisconsin, Minnesota, and Iowa.
            </p>
          </div>
          <div className="card-grid four">
            {differentiators.map((item) => (
              <article className="glass info-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="services">
          <div className="section-heading">
            <p className="eyebrow">Data Services</p>
            <h2>From ready-made leads to custom pipelines.</h2>
            <p>
              Start with a published Upper Midwest dataset for Wisconsin, Minnesota, or Iowa, or ask for
              a tailored extract, advisory engagement, or reporting workflow.
            </p>
          </div>
          <div className="card-grid three">
            {services.map((item) => (
              <article className="glass info-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-copy">
            <p className="eyebrow">Contact</p>
            <h2>Request custom data or a conversation.</h2>
            <p>
              Tell us the pack, niche, geography, or enrichment question you are working on. We will
              reply with the right dataset, custom pull, or pipeline.
            </p>
            <p className="contact-email">
              Prefer email? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </div>
          <div className="contact-panel">
            <ContactForm />
          </div>
        </section>
      </PurchaseProvider>
    </SiteShell>
  );
}
