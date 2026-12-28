const TRIGGERS = [
  {
    name: "Minneapolis Aging-Roof Homeowner Triggers",
    region: "Minneapolis, MN",
    rows: "80,945",
    detail: "61,773 stacked storm-hit combo homes — aging roofs matched with 2025–2026 hail and wind hits.",
  },
  {
    name: "Minneapolis Aging HVAC & Water Heater Triggers",
    region: "Minneapolis, MN",
    rows: "86,927",
    detail: "77,254 homes with both aging HVAC and an aging water heater; 55,129 stack 4 triggers.",
  },
  {
    name: "Minneapolis City Code Violations & Citations",
    region: "Minneapolis, MN",
    rows: "67,936",
    detail: "19,558 open or active violations; 48,365 rows matched to a homeowner.",
  },
  {
    name: "Minneapolis Long-Tenure Homeowners 20+ Years",
    region: "Minneapolis, MN",
    rows: "24,572",
    detail: "Owners with 20 or more years since the last recorded sale, stacked with aging-roof, HVAC, and storm triggers.",
  },
  {
    name: "Milwaukee WI Multi-Trigger Homeowner Dataset",
    region: "Milwaukee, WI",
    rows: "134,591",
    detail: "Aging roof, aging HVAC and water heater, long-tenure ownership, tax delinquency, and storm-zone ZIP triggers in one file.",
  },
  {
    name: "Madison / Dane County, WI Homeowner Triggers",
    region: "Madison / Dane County, WI",
    rows: "70,574",
    detail:
      "70,574 residential parcels, with 60,630 stacking 4+ triggers: Aging-Roof, Aging HVAC, Aging Water Heater, Storm-Zone ZIP, and Foreclosure/Estate.",
  },
  {
    name: "Cedar Rapids IA Residential Building Permits",
    region: "Cedar Rapids, IA",
    rows: "10,377",
    detail: "Residential permits issued January 2025 through November 2026, with trade category, dates, and estimated cost.",
  },
  {
    name: "Midwest Tax-Delinquent Properties",
    region: "WI & IA",
    rows: "9,057",
    detail: "9,057 rows across WI & IA, with delinquent amount due, multi-year delinquency, and storm-zone ZIP flags.",
  },
  {
    name: "Midwest Foreclosure, Sheriff Sale & Estate Transfers",
    region: "Wisconsin & Upper Midwest",
    rows: "1,942",
    detail: "Estate and probate transfers, foreclosure and sheriff deeds, and upcoming sheriff sales.",
  },
  {
    name: "Midwest Commercial New-Business & Occupancy Permits",
    region: "WI, MN & IA",
    rows: "7,603",
    detail: "New business licenses, occupancy and change-of-use permits, tenant build-outs, and commercial remodels.",
  },
] as const;

export function TriggerCatalog() {
  return (
    <section className="section tn-triggers" id="trigger-datasets" aria-labelledby="tn-triggers-title">
      <div className="section-heading">
        <p className="eyebrow">New Upper Midwest trigger datasets</p>
        <h2 id="tn-triggers-title">Contractor trigger lists, stacked and ready to work.</h2>
        <p className="tn-lead">
          Ten newly built trigger datasets across Minneapolis, Milwaukee, Madison / Dane County, Cedar Rapids, and the wider
          Upper Midwest. Each row carries the owner and property fields your crew needs for direct mail,
          door-knocking, and ad audiences.
        </p>
      </div>
      <div className="tn-trigger-grid">
        {TRIGGERS.map((item) => (
          <article className="glass tn-trigger-card" key={item.name}>
            <p className="tn-trigger-region">{item.region}</p>
            <h3>{item.name}</h3>
            <p className="tn-trigger-rows">
              <strong>{item.rows}</strong> <span>rows</span>
            </p>
            <p className="tn-trigger-detail">{item.detail}</p>
          </article>
        ))}
      </div>
      <p className="tn-expanding">
        <strong>Expanding Next:</strong> Vacant &amp; New-Construction Lots, NWS 6&quot;+ Snowfall &amp; Freeze
        ZIP Alerts, and Commercial Lot Acreage &amp; Building SqFt Sizing.
      </p>
      <p className="tn-trigger-cta">
        <a className="mp-btn mp-btn-primary" href="#lead-packs">
          Get these triggers in a weekly feed
        </a>
        <a className="mp-btn mp-btn-ghost" href="#mcp-connector">
          Query them with the AI Connector
        </a>
      </p>
    </section>
  );
}
