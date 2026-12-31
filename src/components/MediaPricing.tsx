type MediaCard = {
  id: string;
  name: string;
  price: string;
  compareAt?: string;
  unit?: string;
  line: string;
  copy: string;
  cta: string;
  checkout: string;
  triggers: string;
  points: string[];
  tone: "cyan" | "amber";
  featured?: boolean;
  badge?: string;
};

const AERIAL_POINT = "aerial-roof-measurement";

const FEEDS: MediaCard[] = [
  {
    id: "trigger-5-regions",
    name: "5-Region Weekly",
    price: "$9.99",
    unit: "/mo",
    line: "5 Regions · Monthly subscription",
    copy: "Weekly contractor trigger CSVs across 5 regions, refreshed every Monday. Billed monthly.",
    triggers:
      "Includes Aging-Roof, GPS & Aerial Roof Imaging for Bad, Damaged, Worn & Aging Roofs, Aging HVAC & Water Heater, City Code Violations & Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale & Estate Transfers, and Commercial New-Business & Occupancy Permits, stacked with NOAA severe storms, winter weather events, FEMA risk scores, and Census housing-age data. Includes AI MCP Connector access.",
    points: [
      "50 full previews",
      AERIAL_POINT,
      "Weekly CSVs every Monday for your 5 regions",
      "GPS & aerial roof imaging for bad, damaged, worn, or aging roofs",
      "Storm/hail, permit, and homeowner triggers + AI MCP access · Ad-supported",
    ],
    cta: "Subscribe — $9.99/mo",
    checkout: "https://buy.stripe.com/dRm6oI3pEgdB1fKa5b0000J",
    tone: "cyan",
  },
  {
    id: "trigger-national-50-state",
    name: "All 50 States Weekly",
    price: "$19.99",
    unit: "/mo",
    line: "All 50 States · Monthly subscription",
    copy: "Weekly contractor trigger CSVs across all 50 US states — 33,642 US ZIP codes and 3,125 counties — refreshed every Monday. Billed monthly.",
    triggers:
      "Nationwide coverage stacked with NOAA severe storms, winter weather events, FEMA risk scores, and Census housing-age data, plus Aging-Roof, GPS & Aerial Roof Imaging for Bad, Damaged, Worn & Aging Roofs, Aging HVAC & Water Heater, City Code Violations & Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale & Estate Transfers, and Commercial New-Business & Occupancy Permits. Includes AI MCP Connector access.",
    points: [
      "100 full previews",
      AERIAL_POINT,
      "Weekly CSVs every Monday across all 50 US states",
      "GPS & aerial roof imaging for bad, damaged, worn, or aging roofs",
      "Storm/hail, permit, and homeowner triggers + AI MCP access · Ad-supported",
    ],
    cta: "Subscribe — $19.99/mo",
    checkout: "https://buy.stripe.com/14AcN6d0e6D14rWgtz0000K",
    tone: "amber",
    featured: true,
    badge: "Most Popular / Best Value",
  },
  {
    id: "trigger-enterprise",
    name: "Enterprise Weekly",
    price: "$39.99",
    unit: "/mo",
    line: "All 50 States · Enterprise · Monthly subscription",
    copy: "All 50 US states nationwide feeds with priority custom area pulls, refreshed every Monday. Billed monthly.",
    triggers:
      "Nationwide feeds plus priority custom area pulls, multi-seat team access, and full API/MCP access, with GPS & Aerial Roof Imaging flags for bad, damaged, worn, or aging roofs, NOAA severe storms, winter weather events, FEMA risk scores, Census housing-age data, residential permits, and new-mover homeowner signals.",
    points: [
      "Unlimited full previews · 100% ad-free",
      AERIAL_POINT,
      "Nationwide Monday CSVs plus priority custom area pulls",
      "GPS & aerial roof imaging flags, storm/hail, permits, and homeowner triggers",
      "Multi-seat team and full API/MCP access · 100% ad-free",
    ],
    cta: "Subscribe — $39.99/mo",
    checkout: "https://buy.stripe.com/fZufZi1hwbXlgaE7X30000L",
    tone: "amber",
  },
];

function Card({ card }: { card: MediaCard }) {
  return (
    <article
      className={`mp-card mp-card-${card.tone}${card.featured ? " is-featured" : ""}`}
      id={card.id}
    >
      <div className="mp-card-top">
        <h3>{card.name}</h3>
        {card.badge ? <span className="mp-badge mp-badge-amber">{card.badge}</span> : null}
      </div>
      <p className="mp-price">
        {card.compareAt ? (
          <s className="price-was" aria-label={`Regular price ${card.compareAt}${card.unit ?? ""}`}>
            {card.compareAt}
            {card.unit}
          </s>
        ) : null}
        <span>{card.price}</span>
        {card.unit ? <small className="mp-unit">{card.unit}</small> : null}
      </p>
      {card.compareAt ? <p className="sale-pill">ON SALE — 20% OFF</p> : null}
      <p className="mp-line">{card.line}</p>
      <ul className="mp-card-points">
        {card.points.map((point) =>
          point === AERIAL_POINT ? (
            <li key={point} className="mp-aerial-highlight">
              <strong>Aerial Roof Imaging &amp; Overhead Satellite Measurement</strong>
              <span>Address/GPS lookup and trace-to-measure roof square footage in the Estimates tab</span>
            </li>
          ) : (
            <li key={point} className={(card.featured && point === "100 full previews") || (card.id === "trigger-5-regions" && point === "50 full previews") ? "mp-preview-highlight" : undefined}>{point}</li>
          )
        )}
      </ul>
      <a className="mp-card-cta" href={card.checkout} target="_blank" rel="noopener noreferrer">
        {card.cta}
      </a>
    </article>
  );
}

export function MediaPricing() {
  return (
    <section className="mp-pricing" id="lead-packs" aria-labelledby="mp-pricing-title">
      <span id="plans" aria-hidden="true" />
      <div className="mp-pricing-map" aria-hidden="true" />
      <header className="mp-pricing-head">
        <a className="mp-pricing-brand" href="#top" aria-label="True North Data Services">
          <img src="/images/true-north-logo-horizontal.png?v=20261230-logo2" alt="True North Data Services" width={849} height={216} />
        </a>
        <div className="mp-pricing-title">
          <h2 id="mp-pricing-title">Nationwide Weekly Data Subscriptions</h2>
          <p>
            <span>44.81° N, 91.50° W</span>
            <span aria-hidden="true">·</span>
            <span>All 50 States</span>
            <span aria-hidden="true">·</span>
            <span>Monday Delivery</span>
          </p>
        </div>
      </header>

      <p className="mp-pricing-intro">
        Weekly contractor trigger CSVs across all 50 US states, delivered every Monday and filtered to your checkout area.
        Storm &amp; hail, residential permits, homeowner signals, and GPS &amp; aerial roof imaging — every plan includes Aerial Roof Imaging &amp; Overhead Satellite Measurement in the Estimates tab and AI MCP Connector access.
      </p>

      <p className="mp-row-label mp-row-amber" id="trigger-lists">
        <i aria-hidden="true" /> Nationwide Monthly Data Plans
      </p>
      <div className="mp-grid">
        {FEEDS.map((card) => (
          <Card card={card} key={card.id} />
        ))}
      </div>

      <aside className="mp-waitlist" id="quote-waitlist">
        <div>
          <p className="mp-waitlist-kicker">Coming Soon / Early Access</p>
          <h3>Exclusive 1-to-1 Homeowner Quote Requests — Join the County Waitlist</h3>
          <p>
            Exclusive quote requests are not on sale yet. Join the county waitlist and we will contact you
            when real homeowner quote volume is ready in your area.
          </p>
        </div>
        <a className="mp-waitlist-link" href="#contact">
          Join the County Waitlist
        </a>
      </aside>

    </section>
  );
}
