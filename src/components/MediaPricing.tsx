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
  tone: "cyan" | "amber";
  featured?: boolean;
  badge?: string;
};

const FEEDS: MediaCard[] = [
  {
    id: "trigger-single-metro",
    name: "Single Metro Weekly",
    price: "$31.20",
    compareAt: "$39",
    unit: "/mo",
    line: "1 Metro or County · Monthly subscription",
    copy: "Weekly contractor triggers for 1 metro or county anywhere in the US, refreshed every Monday. Billed monthly.",
    triggers:
      "Includes Aging-Roof, Aging HVAC & Water Heater, City Code Violations & Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale & Estate Transfers, and Commercial New-Business & Occupancy Permits, stacked with NOAA severe storms, winter weather events, FEMA risk scores, and Census housing-age data. Includes AI MCP Connector access.",
    cta: "Subscribe — $31.20/mo",
    checkout: "https://buy.stripe.com/4gMcN64tI2mL6A44KR0000G",
    tone: "amber",
  },
  {
    id: "trigger-multi-region",
    name: "Multi-Region Weekly",
    price: "$119.20",
    compareAt: "$149",
    unit: "/mo",
    line: "Multiple Regions · Monthly subscription",
    copy: "Weekly contractor triggers across multiple regions, refreshed every Monday. Billed monthly.",
    triggers:
      "Includes every stacked trigger: Aging-Roof, Aging HVAC & Water Heater, City Code Violations & Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale & Estate Transfers, and Commercial New-Business & Occupancy Permits, with NOAA severe storms, winter weather events, FEMA risk scores, and Census housing-age data. Includes AI MCP Connector access.",
    cta: "Subscribe — $119.20/mo",
    checkout: "https://buy.stripe.com/3cI6oI5xM7H5bUoelr0000H",
    tone: "amber",
    featured: true,
    badge: "Most Popular / Best Value",
  },
  {
    id: "trigger-national-50-state",
    name: "National 50-State Weekly",
    price: "$239.20",
    compareAt: "$299",
    unit: "/mo",
    line: "All 50 States + DC · Monthly subscription",
    copy: "Weekly contractor triggers across all 50 states and DC — 33,642 US ZIP codes and 3,125 counties — refreshed every Monday. Billed monthly.",
    triggers:
      "Nationwide coverage stacked with NOAA severe storms, winter weather events, FEMA risk scores, and Census housing-age data, plus Aging-Roof, Aging HVAC & Water Heater, City Code Violations & Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale & Estate Transfers, and Commercial New-Business & Occupancy Permits. Includes AI MCP Connector access.",
    cta: "Subscribe — $239.20/mo",
    checkout: "https://buy.stripe.com/7sYcN65xMf9xe2w1yF0000I",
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
      <p className="mp-copy">{card.copy}</p>
      <p className="mp-triggers">{card.triggers}</p>
      <a className="mp-card-cta" href={card.checkout} target="_blank" rel="noopener noreferrer">
        {card.cta}
      </a>
    </article>
  );
}

export function MediaPricing() {
  return (
    <section className="mp-pricing" id="lead-packs" aria-labelledby="mp-pricing-title">
      <div className="mp-pricing-map" aria-hidden="true" />
      <header className="mp-pricing-head">
        <a className="mp-pricing-brand" href="#top" aria-label="True North Data Services">
          <img src="/images/true-north-logo-horizontal.png" alt="True North Data Services" width={849} height={216} />
        </a>
        <div className="mp-pricing-title">
          <h2 id="mp-pricing-title">Nationwide Weekly Data Subscriptions</h2>
          <p>
            <span>44.81° N, 91.50° W</span>
            <span aria-hidden="true">·</span>
            <span>All 50 States + DC</span>
            <span aria-hidden="true">·</span>
            <span>Monday Delivery</span>
          </p>
        </div>
      </header>

      <p className="mp-pricing-intro">
        Nationwide contractor trigger data covering all 50 states and DC: 33,642 US ZIP codes and 3,125
        counties, stacked with NOAA severe storms, winter weather events, FEMA risk scores, and Census
        housing-age data, alongside metro parcel datasets. Delivered every Monday morning and filtered to
        the exact county, metro, region, or state you enter at checkout. Every plan is a monthly
        subscription and includes AI MCP Connector access.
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

      <a className="mp-commercial-bar" href="#commercial">
        <span>
          <strong>Commercial Add-On:</strong> <b>333,598</b> metro commercial parcels (WI, MN, IA)
          available alongside the nationwide weekly data feeds.
        </span>
        <span className="mp-commercial-link">TrueNorthData.pro</span>
      </a>
    </section>
  );
}
