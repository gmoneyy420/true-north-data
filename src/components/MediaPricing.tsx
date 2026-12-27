type MediaCard = {
  id: string;
  name: string;
  price: string;
  unit?: string;
  perLead?: string;
  line: string;
  copy: string;
  cta: string;
  checkout: string;
  tone: "cyan" | "amber";
  featured?: boolean;
  badge?: string;
};

const LEADS: MediaCard[] = [
  {
    id: "starter-lead-pack",
    name: "Starter Lead Pack",
    price: "$199",
    perLead: "$39.80 / lead",
    line: "5 Exclusive Opt-In Leads",
    copy: "100% exclusive homeowner quote requests. Never shared or resold.",
    cta: "Buy Starter — $199",
    checkout: "https://buy.stripe.com/6oUeVe6BQ7H53nS3GN0000q",
    tone: "cyan",
  },
  {
    id: "pro-lead-pack",
    name: "Pro Lead Pack",
    price: "$349",
    perLead: "$34.90 / lead",
    line: "10 Exclusive Opt-In Leads",
    copy: "Priority routing + territory lock for WI, MN & IA service crews.",
    cta: "Buy Pro — $349",
    checkout: "https://buy.stripe.com/4gM3cw9O2gdB8Ic9170000r",
    tone: "cyan",
    featured: true,
    badge: "Best Value",
  },
  {
    id: "lead-subscription",
    name: "Weekly Auto-Replenish",
    price: "$179",
    unit: "/mo",
    line: "5 Exclusive Leads / Month",
    copy: "Steady monthly homeowner quote pipeline with automated refill.",
    cta: "Subscribe — $179/mo",
    checkout: "https://buy.stripe.com/9B6dRa4tIf9x0bGdhn0000s",
    tone: "cyan",
  },
];

const INTENT: MediaCard[] = [
  {
    id: "trigger-single-metro",
    name: "Single Metro Weekly",
    price: "$29",
    unit: "/mo",
    line: "Permits & Homebuyers",
    copy: "Weekly residential permit & recent buyer feed for one metro.",
    cta: "Subscribe — $29/mo",
    checkout: "https://buy.stripe.com/8x24gAf8m4uTe2wgtz0000t",
    tone: "amber",
  },
  {
    id: "trigger-upper-midwest",
    name: "Upper Midwest Weekly Feed",
    price: "$69",
    unit: "/mo",
    line: "Full WI + MN + IA Feed",
    copy: "Tri-state weekly residential permits & homebuyer intent alerts.",
    cta: "Subscribe — $69/mo",
    checkout: "https://buy.stripe.com/14A3cw5xM5yX4rW6SZ0000u",
    tone: "amber",
    featured: true,
  },
  {
    id: "trigger-30day-snapshot",
    name: "30-Day Snapshot",
    price: "$49",
    unit: "one-time",
    line: "Permits & New Movers",
    copy: "Instant 30-day export in ready-to-import CSV & Parquet.",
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
        {card.badge ? <span className="mp-badge">{card.badge}</span> : null}
      </div>
      <p className="mp-price">
        <span>{card.price}</span>
        {card.unit ? <small className="mp-unit">{card.unit}</small> : null}
        {card.perLead ? <small className="mp-per">{card.perLead}</small> : null}
      </p>
      <p className="mp-line">{card.line}</p>
      <p className="mp-copy">{card.copy}</p>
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
          <h2 id="mp-pricing-title">Homeowner Leads &amp; Intent Pricing</h2>
          <p>
            <span>44.81° N, 91.50° W</span>
            <span aria-hidden="true">·</span>
            <span>WI · MN · IA</span>
            <span aria-hidden="true">·</span>
            <span>Instant Checkout</span>
          </p>
        </div>
      </header>

      <p className="mp-row-label mp-row-cyan" id="lead-pack-row">
        <i aria-hidden="true" /> Exclusive Opt-In Homeowner Quote Lead Packs
      </p>
      <div className="mp-grid">
        {LEADS.map((card) => (
          <Card card={card} key={card.id} />
        ))}
      </div>

      <p className="mp-row-label mp-row-amber" id="trigger-lists">
        <i aria-hidden="true" /> Weekly Homeowner Intent Trigger Lists
      </p>
      <div className="mp-grid">
        {INTENT.map((card) => (
          <Card card={card} key={card.id} />
        ))}
      </div>

      <a className="mp-commercial-bar" href="#commercial">
        <span>
          <strong>Commercial Add-On:</strong> <b>333,598</b> Upper Midwest commercial parcels (WI, MN, IA)
          available alongside homeowner packs.
        </span>
        <span className="mp-commercial-link">TrueNorthData.pro</span>
      </a>
    </section>
  );
}
