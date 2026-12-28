const TRIGGERS = [
  {
    name: "Austin / Travis & Dallas / Dallas County, TX Homeowner Triggers",
    region: "Austin & Dallas, TX",
    rows: "987,120",
    detail:
      "987,120 residential homeowner parcels across Travis and Dallas counties, stacked with aging-roof, aging HVAC, aging water heater, long-tenure, recent-buyer, code-violation, and storm and winter ZIP triggers.",
    sample: "/samples/homeowner_triggers_austin_dallas_tx_sample_5.csv",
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
    name: "Chicago / Cook County, IL Homeowner Triggers",
    region: "Chicago / Cook County, IL",
    rows: "432,809",
    detail:
      "432,809 City of Chicago residential parcels with owner and mailing address, stacked with aging-roof, aging HVAC, aging water heater, long-tenure, active code-violation, and storm ZIP triggers.",
    sample: "/samples/homeowner_triggers_chicago_cook_il_sample_5.csv",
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
    name: "Milwaukee WI Multi-Trigger Homeowner Dataset",
    region: "Milwaukee, WI",
    rows: "134,591",
    detail: "Aging roof, aging HVAC and water heater, long-tenure ownership, tax delinquency, and storm-zone ZIP triggers in one file.",
  },
  {
    name: "Minneapolis Aging-Roof Homeowner Triggers",
    region: "Minneapolis, MN",
    rows: "80,945",
    detail: "61,773 stacked storm-hit combo homes — aging roofs matched with 2025–2026 hail and wind hits.",
  },
  {
    name: "Madison / Dane County, WI Homeowner Triggers",
    region: "Madison / Dane County, WI",
    rows: "70,574",
    detail:
      "70,574 residential parcels, with 60,630 stacking 4+ triggers: Aging-Roof, Aging HVAC, Aging Water Heater, Storm-Zone ZIP, and Foreclosure/Estate.",
  },
] as const;

export function TriggerCatalog() {
  return (
    <section className="section tn-triggers" id="trigger-datasets" aria-labelledby="tn-triggers-title">
      <div className="section-heading">
        <p className="eyebrow">Expanding nationwide</p>
        <h2 id="tn-triggers-title">7 flagship contractor trigger datasets, expanding nationwide.</h2>
        <p className="tn-lead">
          Seven flagship trigger datasets: Austin &amp; Dallas, Columbus &amp; Cleveland, Chicago / Cook County,
          Denver, Milwaukee, Minneapolis, and Madison / Dane County. We are expanding nationwide. Each row carries
          the owner and property fields your crew needs for direct mail, door-knocking, and ad audiences.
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
