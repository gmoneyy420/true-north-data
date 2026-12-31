type SkipTracePack = {
  credits: number;
  price: string;
  unitAmount: number;
  perHit: string;
  productId: string;
  priceId: string;
  checkout: string;
  bestValue?: boolean;
};

export const SKIP_TRACE_PACKS: SkipTracePack[] = [
  {
    credits: 50,
    price: "$9.99",
    unitAmount: 999,
    perHit: "$0.20",
    productId: "prod_Vuh95CQLQcORRJ",
    priceId: "price_1UsrpvJxHMmjlaiQKEvIjCFL",
    checkout: "https://buy.stripe.com/4gMbJ23pE9PdcYselr0000O",
  },
  {
    credits: 100,
    price: "$14.99",
    unitAmount: 1499,
    perHit: "$0.15",
    productId: "prod_Vuh9U46bjTgyxV",
    priceId: "price_1UsrpyJxHMmjlaiQch6w467Q",
    checkout: "https://buy.stripe.com/3cI8wQaS6e5te2w6SZ0000P",
    bestValue: true,
  },
];

export function SkipTraceCredits() {
  return (
    <section className="skip-trace" id="skip-trace" aria-labelledby="skip-trace-title">
      <div className="skip-trace-inner">
        <header className="skip-trace-head">
          <p className="skip-trace-eyebrow">True North Contractor Intelligence · Homeowner Contact Lookup</p>
          <h2 id="skip-trace-title">Skip Tracing Credit Packs</h2>
          <p>
            Choose <strong>50 or 100 matched homeowner skip-trace lookups</strong> to find the property
            owner behind a home address across All 50 States. Each matched lookup returns the available
            contact details below.
          </p>
        </header>

        <ul className="skip-trace-includes">
          <li>
            <h3>Mobile &amp; landline phones</h3>
            <p>Homeowner mobile and landline phone numbers for the property.</p>
          </li>
          <li>
            <h3>Do Not Call flags</h3>
            <p>A DNC flag on every returned phone number, so you can check it before reaching out.</p>
          </li>
          <li>
            <h3>Personal email addresses</h3>
            <p>Personal email addresses associated with the matched homeowner.</p>
          </li>
          <li>
            <h3>Owner &amp; mailing address</h3>
            <p>The property owner&apos;s name and mailing address, including absentee owners.</p>
          </li>
        </ul>

        <div className="skip-trace-grid">
          {SKIP_TRACE_PACKS.map((pack) => (
            <article className={`skip-trace-card${pack.bestValue ? " is-best" : ""}`} key={pack.credits}>
              <div className="skip-trace-card-top">
                <h3>{pack.credits}-Lead Skip-Trace Pack</h3>
                {pack.bestValue ? <span className="skip-trace-badge">Best Value</span> : null}
              </div>
              <p className="skip-trace-price">
                <span>{pack.price}</span>
                <small>One-time purchase</small>
              </p>
              <p className="skip-trace-unit">{pack.perHit} per matched lookup</p>
              <ul>
                <li>{pack.credits} matched homeowner skip-trace credits</li>
                <li>Phones, DNC flags, personal emails, owner &amp; mailing address</li>
                <li>Misses are free — no credit deducted when no match is found</li>
                <li>Credits never expire</li>
              </ul>
              <a
                className="skip-trace-buy"
                href={pack.checkout}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buy {pack.credits} Credits — {pack.price}
              </a>
            </article>
          ))}
        </div>

        <p className="skip-trace-note">
          These are optional add-on credit packs, purchased separately from the $9.99/mo Pro Edition
          subscription. No recurring charge. Checkout collects your email address — use the same email
          as your True North Contractor Intelligence account. Contact details vary by property, and
          some matched records may not include every phone number, email, or address field.
        </p>

        <aside className="skip-trace-compliance" aria-label="TCPA and Do Not Call compliance">
          <h3>TCPA &amp; Do Not Call compliance</h3>
          <p>
            Contractors are responsible for complying with the Telephone Consumer Protection Act
            (TCPA), federal and state Do Not Call rules, CAN-SPAM, and other applicable laws before
            contacting homeowners. Scrub numbers against the National Do Not Call Registry, state
            registries, and your own internal do-not-call list before calling or texting. Do not call
            or text numbers flagged as DNC unless you have a lawful exception. Obtain any required
            prior express written consent before using autodialed or prerecorded calls or sending
            marketing texts, call only during permitted hours, and honor opt-out requests promptly.
            A number without a DNC flag is not, by itself, permission to contact the homeowner.
            Do not use this information for credit, employment, tenant screening, insurance, or
            other eligibility decisions covered by the Fair Credit Reporting Act.
          </p>
        </aside>
      </div>
    </section>
  );
}
