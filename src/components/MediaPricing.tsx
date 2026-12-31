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
    id: "trigger-pro-edition",
    name: "Pro Edition",
    price: "$9.99",
    unit: "/mo",
    line: "All 50 States · Monthly subscription",
    copy: "Unlocks everything across All 50 States — full property trigger feeds, weekly CSVs, bid tools, and AI/MCP connector access. Supported by paid ads.",
    triggers: "",
    points: [
      "Full property trigger feeds across All 50 States",
      AERIAL_POINT,
      "Weekly CSVs every Monday",
      "Storm/hail, permit, and homeowner triggers",
      "Bid tools and AI/MCP connector access",
      "Supported by paid ads · Cancel anytime",
    ],
    cta: "Subscribe — $9.99/mo",
    checkout: "https://buy.stripe.com/dRm6oI3pEgdB1fKa5b0000J",
    tone: "amber",
    featured: true,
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
      <ul className="mp-card-points">
        {card.points.map((point) =>
          point === AERIAL_POINT ? (
            <li key={point}>Aerial Roof Imaging &amp; Satellite Roofline Measurement — Roof geometry, square footage, and pitch for faster bids and 0–100 opportunity scoring</li>
          ) : (
            <li key={point} className={card.featured && point === "Full property trigger feeds across All 50 States" ? "mp-preview-highlight" : undefined}>{point}</li>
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
      <span id="pricing" aria-hidden="true" />
      <div className="mp-pricing-map" aria-hidden="true" />
      <header className="mp-pricing-head">
        <a className="mp-pricing-brand" href="#top" aria-label="True North Contractor Intelligence">
          <img src="/images/true-north-logo-horizontal.png?v=20261231-ci" alt="True North Contractor Intelligence" width={849} height={216} />
        </a>
        <div className="mp-pricing-title">
          <h2 id="mp-pricing-title">Nationwide Weekly Data Subscription</h2>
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
        Weekly contractor trigger CSVs across All 50 States, delivered every Monday and filtered to your checkout area.
        Storm &amp; hail, residential permits, homeowner signals, and GPS &amp; aerial roof imaging — Pro Edition includes Aerial Roof Imaging &amp; Satellite Roofline Measurement and AI MCP Connector access.
      </p>

      <p className="mp-row-label mp-row-amber" id="trigger-lists">
        <i aria-hidden="true" /> Nationwide Monthly Data Plan
      </p>
      <div className="bidding-pricing-note">
        <p>
          Start free: Contractor Intelligence's exterior construction bidding and estimator tool is 100% free for everyone, with no subscription, credit card, or API key required.
          Get 3 free lookups per day (customer name &amp; address only — no phone number or email; sign-in required).
        </p>
        <a href="https://app.truenorthdata.pro">Open Contractor Intelligence →</a>
      </div>
      <div className="mp-grid">
        {FEEDS.map((card) => (
          <Card card={card} key={card.id} />
        ))}
      </div>

      <div className="bidding-pricing-note">
        <p>Need homeowner phone numbers and personal email addresses? Choose an optional one-time pack of 50 or 100 skip-trace credits.</p>
        <a className="skip-trace-pricing-link" href="#skip-trace">View Skip Tracing Credit Packs →</a>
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
