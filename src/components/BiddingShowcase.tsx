import { TRADES } from "@/lib/constructionTrades";

export function BiddingShowcase() {
  return (
    <section className="section bidding-showcase" id="free-estimator" aria-labelledby="free-estimator-title">
      <div className="section-heading">
        <p className="eyebrow">Contractor Intelligence · Estimates tab</p>
        <h2 id="free-estimator-title">100% Free <span style={{ whiteSpace: "nowrap" }}>12-Trade</span> Construction Bidding &amp; Estimator Tool</h2>
        <p>
          Anyone can price construction bids, calculate totals, and export or print itemized estimates completely free.
          No subscription, credit card, or API key required.
        </p>
      </div>

      <div className="glass bidding-main">
        <div className="bidding-main-copy">
          <p className="panel-kicker">Free for everyone</p>
          <h3>From first measurement to finished bid</h3>
          <p>
            Choose a trade, enter your job details, and adjust materials, labor, and other costs to build a line-item estimate.
            Use it for contract bids or to price the renovation costs on a potential real estate investment.
          </p>
        </div>
        <ul className="bidding-trades" aria-label="12 supported construction trades">
          {Object.values(TRADES).map((trade) => <li key={trade.label}>{trade.label}</li>)}
        </ul>
        <div className="bidding-actions">
          <a className="mp-btn mp-btn-primary" href="https://app.truenorthdata.pro">Open Free Estimator</a>
          <a className="mp-btn mp-btn-ghost" href="#estimate-calculator">Use Website Calculator</a>
        </div>
      </div>

      <div className="bidding-grid">
        <article className="glass info-card bidding-card" id="aerial-roof-imaging">
          <p className="panel-kicker">Included in both monthly plans</p>
          <h3>Aerial Roof Imaging &amp; Satellite Roofline Measurement</h3>
          <p>
            Look up a property by address or GPS coordinates and view it from above across all 50 US states.
            Trace the roofline to measure roof geometry and square footage, then account for pitch.
          </p>
          <p>
            Use those measurements to prepare bids faster and understand the property's 0–100 opportunity score before you visit the jobsite.
          </p>
          <a className="bidding-link" href="https://app.truenorthdata.pro">Measure a roof in Contractor Intelligence →</a>
        </article>

        <article className="glass info-card bidding-card" id="free-previews">
          <p className="panel-kicker">Free · Sign-in required</p>
          <h3>3 Free Daily Full Previews</h3>
          <p>
            Sign in to test 3 real, unmasked property previews per day in an area of your choice.
            See owner names and street addresses and export those previews to CSV, with no API key needed.
          </p>
          <p>
            Ready for ongoing property trigger leads and CSV exports? Choose All 50 States Weekly at $19.99/mo with 100 full previews,
            or Enterprise Weekly at $39.99/mo with unlimited full previews and CSV exports.
          </p>
          <div className="bidding-card-links">
            <a className="bidding-link" href="https://app.truenorthdata.pro">Try 3 free daily previews →</a>
            <a className="bidding-link" href="#plans">Compare monthly plans →</a>
          </div>
        </article>
      </div>
    </section>
  );
}
