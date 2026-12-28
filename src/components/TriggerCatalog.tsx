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
  {
    name: "Denver, CO Homeowner Triggers",
    region: "Denver, CO",
    rows: "210,708",
    detail:
      "210,708 Denver residential homeowner parcels stacked with aging-roof, aging HVAC, aging water heater, long-tenure, recent-buyer, code-violation, and storm and winter ZIP triggers.",
    sample: "/samples/homeowner_triggers_denver_co_sample_5.csv",
  },
  {
    name: "Chicago / Cook County, IL Homeowner Triggers",
    region: "Chicago / Cook County, IL",
    rows: "432,809",
    detail:
      "432,809 City of Chicago residential parcels with owner and mailing address, stacked with aging-roof, aging HVAC, aging water heater, long-tenure, active code-violation, and storm ZIP triggers.",
    sample: "/samples/homeowner_triggers_chicago_cook_il_sample_5.csv",
  },
  {
    name: "Columbus / Franklin & Cleveland / Cuyahoga, OH Homeowner Triggers",
    region: "Columbus & Cleveland, OH",
    rows: "783,380",
    detail:
      "783,380 residential homeowner parcels across Franklin and Cuyahoga counties, with 747,625 stacking 5 or more triggers.",
    sample: "/samples/homeowner_triggers_columbus_cuyahoga_oh_sample_5.csv",
  },
  {
    name: "Austin / Travis & Dallas / Dallas County, TX Homeowner Triggers",
    region: "Austin & Dallas, TX",
    rows: "987,120",
    detail:
      "987,120 residential homeowner parcels across Travis and Dallas counties, stacked with aging-roof, aging HVAC, aging water heater, long-tenure, recent-buyer, code-violation, and storm and winter ZIP triggers.",
    sample: "/samples/homeowner_triggers_austin_dallas_tx_sample_5.csv",
  },
] as const;

export function TriggerCatalog() {
  return (
    <section className="section tn-triggers" id="trigger-datasets" aria-labelledby="tn-triggers-title">
      <div className="section-heading">
        <p className="eyebrow">New nationwide metro trigger datasets</p>
        <h2 id="tn-triggers-title">Contractor trigger lists, stacked and ready to work.</h2>
        <p className="tn-lead">
          Fourteen trigger datasets across Minneapolis, Milwaukee, Madison / Dane County, Cedar Rapids, and the wider
          Upper Midwest, plus new national metros: Denver, Chicago / Cook County, Columbus &amp; Cleveland, and Austin
          &amp; Dallas. Each row carries the owner and property fields your crew needs for direct mail,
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
            {"sample" in item ? (
              <p className="tn-trigger-detail">
                <a href={item.sample} download>
                  Download 5-row sample CSV
                </a>
              </p>
            ) : null}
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
