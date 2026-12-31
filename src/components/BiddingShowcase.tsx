
export function BiddingShowcase() {
  return (
    <section className="section bidding-showcase" id="free-estimator" aria-labelledby="free-estimator-title">
      <div className="section-heading">
        <p className="eyebrow">Contractor Intelligence · Estimates tab</p>
        <h2 id="free-estimator-title">100% Free Construction Bidding &amp; Estimator Tool</h2>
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
            Choose a project type, enter your job details, and adjust materials, labor, and other costs to build a line-item estimate.
            Use it for contract bids or to price the renovation costs on a potential real estate investment.
          </p>
        </div>
        <ul className="bidding-trades" aria-label="Supported exterior project types">
          {["Roof Replacement", "Storm Hail/Wind Restoration", "Siding Replacement", "Gutters & Downspouts", "Full Exterior Package"].map((label) => <li key={label}>{label}</li>)}
        </ul>
        <div className="bidding-actions">
          <a className="mp-btn mp-btn-primary" href="https://app.truenorthdata.pro">Open Free Estimator</a>
          <a className="mp-btn mp-btn-ghost" href="#estimate-calculator">Use Website Calculator</a>
        </div>
      </div>

      <div className="bidding-grid">
        <article className="glass info-card bidding-card" id="aerial-roof-imaging">
          <p className="panel-kicker">Included in Pro Edition</p>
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
          <h3>1 Free Daily Full Preview</h3>
          <p>
            Sign in to test 1 real, unmasked property preview per day in an area of your choice.
            See the owner name and street address and export that preview to CSV, with no API key needed.
          </p>
          <p>
            Ready for ongoing property trigger leads and CSV exports? Get Pro Edition for $9.99/mo. Unlocks everything across All 50 States — full property trigger feeds, weekly CSVs, bid tools, and AI/MCP connector access. Supported by paid ads.
          </p>
          <div className="bidding-card-links">
            <a className="bidding-link" href="https://app.truenorthdata.pro">Try 1 free daily preview →</a>
            <a className="bidding-link" href="#plans">View Pro Edition →</a>
          </div>
        </article>
      </div>
    </section>
  );
}
