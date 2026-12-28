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
    price: "$39",
    compareAt: "$49",
    unit: "/mo",
    line: "1 Metro or County",
    copy: "Permits, new movers & Storm-Chaser triggers for 1 metro or county, refreshed every Monday.",
    triggers:
      "Now includes the new triggers for your metro or county: Aging-Roof, Aging HVAC & Water Heater, City Code Violations & Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale & Estate Transfers, and Commercial New-Business & Occupancy Permits — including the Milwaukee WI, Madison / Dane County WI, and Cedar Rapids IA expansions. Upcoming: Vacant/New-Construction Lots, NWS 6\"+ Snowfall Alerts, and Commercial Lot Sizing. Includes AI MCP Connector access.",
    cta: "Subscribe — $39/mo",
    checkout: "https://buy.stripe.com/3cI28s8JYaTh8Ic5OV0000y",
    tone: "amber",
  },
  {
    id: "trigger-upper-midwest",
    name: "Upper Midwest Weekly Feed",
    price: "$89",
    compareAt: "$112",
    unit: "/mo",
    line: "Full WI + MN + IA Feed",
    copy: "Full WI + MN + IA weekly homeowner permits, new movers & Storm-Chaser hail/wind feed.",
    triggers:
      "Now includes every new Upper Midwest trigger: Aging-Roof, Aging HVAC & Water Heater, City Code Violations & Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale & Estate Transfers, and Commercial New-Business & Occupancy Permits, plus the Milwaukee WI, Madison / Dane County WI, and Cedar Rapids IA expansions. Upcoming: Vacant/New-Construction Lots, NWS 6\"+ Snowfall Alerts, and Commercial Lot Sizing. Includes AI MCP Connector access.",
    cta: "Subscribe — $89/mo",
    checkout: "https://buy.stripe.com/dRmbJ27FU9Pd6A4a5b0000A",
    tone: "amber",
    featured: true,
    badge: "Most Popular / Best Value",
  },
  {
    id: "trigger-30day-snapshot",
    name: "30-Day Snapshot",
    price: "$49",
    unit: "one-time",
    line: "Filtered CSV, No Subscription",
    copy: "Immediate filtered CSV snapshot for your target county, metro, or state — no recurring billing.",
    triggers:
      "Snapshot now covers the new triggers too: Aging-Roof, Aging HVAC & Water Heater, City Code Violations & Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale & Estate Transfers, and Commercial New-Business & Occupancy Permits, including the Milwaukee WI, Madison / Dane County WI, and Cedar Rapids IA expansions. Upcoming: Vacant/New-Construction Lots, NWS 6\"+ Snowfall Alerts, and Commercial Lot Sizing. Includes AI MCP Connector access.",
    cta: "Buy Snapshot — $49",
    checkout: "https://buy.stripe.com/5kQbJ2gcqd1pcYs6SZ0000v",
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
      {card.compareAt ? <p className="sale-pill">On Sale — 20% Off</p> : null}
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
          <h2 id="mp-pricing-title">Weekly Data Feeds &amp; Snapshots</h2>
          <p>
            <span>44.81° N, 91.50° W</span>
            <span aria-hidden="true">·</span>
            <span>WI · MN · IA</span>
            <span aria-hidden="true">·</span>
            <span>Monday Delivery</span>
          </p>
        </div>
      </header>

      <p className="mp-pricing-intro">
        Ready-to-deliver Upper Midwest Homeowner Intent &amp; Storm-Chaser Data Feeds: residential permits,
        recent homebuyers and new movers, and NOAA-matched hail and wind-hit homeowners, now stacked with
        the new trigger datasets — Aging-Roof, Aging HVAC &amp; Water Heater, City Code Violations &amp;
        Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale &amp; Estate Transfers,
        and Commercial New-Business &amp; Occupancy Permits, including the Milwaukee WI, Madison / Dane County WI, and Cedar Rapids IA
        expansions. Delivered every Monday morning, filtered to the exact county, metro, or state you enter
        at checkout. Every plan includes AI MCP Connector access.
      </p>

      <p className="mp-row-label mp-row-amber" id="trigger-lists">
        <i aria-hidden="true" /> Ready-to-Deliver Homeowner Data Plans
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
          <strong>Commercial Add-On:</strong> <b>333,598</b> Upper Midwest commercial parcels (WI, MN, IA)
          available alongside the weekly homeowner data feeds.
        </span>
        <span className="mp-commercial-link">TrueNorthData.pro</span>
      </a>
    </section>
  );
}
