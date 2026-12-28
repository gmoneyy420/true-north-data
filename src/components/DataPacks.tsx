"use client";

import { useState } from "react";
import {
  IOWA_PACKS,
  MINNESOTA_PACKS,
  UPPER_MIDWEST_BUNDLE,
  WISCONSIN_PACKS,
  stripeCheckoutUrl,
} from "@/lib/packs";

type CatalogPack = {
  id: string;
  name: string;
  price: string;
  cadence: string;
  featured: boolean;
};

const STATE_TABS = [
  { id: "all", label: "All" },
  { id: "wisconsin", label: "Wisconsin" },
  { id: "minnesota", label: "Minnesota" },
  { id: "iowa", label: "Iowa" },
] as const;

type StateTab = (typeof STATE_TABS)[number]["id"];

const COPY: Record<string, { summary: string; bullets: string[] }> = {
  "upper-midwest-bundle": {
    summary: "Wisconsin, Minnesota, and Iowa in one monthly subscription.",
    bullets: [
      "333,598 unmasked commercial parcels across 3 states",
      "12,200+ Minneapolis & St. Paul commercial permits",
      "Weekly Iowa new LLC filings feed",
      "New: Midwest Commercial New-Business & Occupancy Permits (7,603 rows)",
      "Reflects the new Upper Midwest triggers: Aging-Roof, Aging HVAC & Water Heater, City Code Violations & Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale & Estate Transfers, Commercial New-Business & Occupancy Permits, and the Milwaukee WI, Madison / Dane County WI & Cedar Rapids IA expansions",
      "Upcoming: Vacant/New-Construction Lots, NWS 6\"+ Snowfall Alerts, Commercial Lot Sizing",
      "Includes AI MCP Connector access",
    ],
  },
  "single-county": {
    summary: "One Wisconsin county or the Eau Claire–Chippewa metro, monthly.",
    bullets: [
      "Commercial parcels for your county",
      "Recorded property sales",
      "Eau Claire County WI building permits",
      "New triggers for your county or metro, including Milwaukee WI and Madison / Dane County WI",
      "Reflects the new Upper Midwest triggers: Aging-Roof, Aging HVAC & Water Heater, City Code Violations & Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale & Estate Transfers, Commercial New-Business & Occupancy Permits, and the Milwaukee WI, Madison / Dane County WI & Cedar Rapids IA expansions",
      "Upcoming: Vacant/New-Construction Lots, NWS 6\"+ Snowfall Alerts, Commercial Lot Sizing",
      "Includes AI MCP Connector access",
    ],
  },
  "statewide-monthly": {
    summary: "All 72 Wisconsin counties, refreshed monthly.",
    bullets: ["175,865 commercial parcels", "Statewide property sales", "County summary rollup",
      "New: Milwaukee WI Multi-Trigger Homeowner Dataset (134,591 rows), Madison / Dane County WI Homeowner Triggers (70,574 rows), and WI tax-delinquent properties",
      "Reflects the new Upper Midwest triggers: Aging-Roof, Aging HVAC & Water Heater, City Code Violations & Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale & Estate Transfers, Commercial New-Business & Occupancy Permits, and the Milwaukee WI, Madison / Dane County WI & Cedar Rapids IA expansions",
      "Upcoming: Vacant/New-Construction Lots, NWS 6\"+ Snowfall Alerts, Commercial Lot Sizing",
      "Includes AI MCP Connector access"],
  },
  "commercial-snapshot": {
    summary: "Full Wisconsin commercial parcel file. One-time.",
    bullets: ["175,865 parcels, 72 counties", "County summary CSV", "Cleaned and deduplicated"],
  },
  "minnesota-monthly": {
    summary: "Minnesota parcels plus Twin Cities permits, monthly.",
    bullets: ["133,714 unmasked MN parcels", "12,200 Minneapolis & St. Paul permits",
      "New: Minneapolis Aging-Roof, Aging HVAC & Water Heater, Code Violations, and Long-Tenure triggers",
      "Reflects the new Upper Midwest triggers: Aging-Roof, Aging HVAC & Water Heater, City Code Violations & Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale & Estate Transfers, Commercial New-Business & Occupancy Permits, and the Milwaukee WI, Madison / Dane County WI & Cedar Rapids IA expansions",
      "Upcoming: Vacant/New-Construction Lots, NWS 6\"+ Snowfall Alerts, Commercial Lot Sizing",
      "Includes AI MCP Connector access", "CSV and Parquet"],
  },
  "minnesota-snapshot": {
    summary: "Full Minnesota commercial parcel file. One-time.",
    bullets: ["133,714 unmasked MN parcels", "35 counties", "CSV and Parquet"],
  },
  "iowa-monthly": {
    summary: "Iowa parcels plus weekly new LLC filings, monthly.",
    bullets: ["24,019 unmasked IA parcels", "Weekly new LLC filings",
      "New: Cedar Rapids IA Residential Building Permits (10,377 rows) and IA tax-delinquent properties",
      "Reflects the new Upper Midwest triggers: Aging-Roof, Aging HVAC & Water Heater, City Code Violations & Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale & Estate Transfers, Commercial New-Business & Occupancy Permits, and the Milwaukee WI, Madison / Dane County WI & Cedar Rapids IA expansions",
      "Upcoming: Vacant/New-Construction Lots, NWS 6\"+ Snowfall Alerts, Commercial Lot Sizing",
      "Includes AI MCP Connector access", "CSV and Parquet"],
  },
  "iowa-snapshot": {
    summary: "Iowa parcels plus recent LLC formations. One-time.",
    bullets: ["24,019 unmasked IA parcels", "2,800 recent new LLC formations", "CSV and Parquet"],
  },
};

const COMPARE_AT: Record<string, string> = {
  "single-county": "$62",
  "statewide-monthly": "$199",
  "upper-midwest-bundle": "$312",
  "minnesota-monthly": "$189",
  "iowa-monthly": "$99",
};

function PackCard({ pack, badge, buyLabel }: { pack: CatalogPack; badge: string; buyLabel: string }) {
  const checkoutUrl = stripeCheckoutUrl(pack.id);
  const copy = COPY[pack.id];

  return (
    <article className={`glass price-card${pack.featured ? " is-featured" : ""}`}>
      <p className={`featured-badge${pack.featured ? "" : " is-state"}`}>{badge}</p>
      <h3>{pack.name}</h3>
      <p className="price">
        {COMPARE_AT[pack.id] ? (
          <s className="price-was" aria-label={`Regular price ${COMPARE_AT[pack.id]} per month`}>
            {COMPARE_AT[pack.id]}
            {pack.cadence.replace(/\s+/g, "")}
          </s>
        ) : null}
        <span>{pack.price}</span>
        <small>{pack.cadence}</small>
      </p>
      {COMPARE_AT[pack.id] ? <p className="sale-pill">On Sale — 20% Off</p> : null}
      <p>{copy.summary}</p>
      <ul>
        {copy.bullets.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="pack-actions">
        {checkoutUrl ? (
          <a className="btn btn-gold" href={checkoutUrl} target="_blank" rel="noopener noreferrer">
            {buyLabel}
          </a>
        ) : null}
      </div>
    </article>
  );
}

export function DataPacks() {
  const [tab, setTab] = useState<StateTab>("all");
  const show = (state: Exclude<StateTab, "all">) => tab === "all" || tab === state;

  return (
    <>
      <div className="bundle-feature">
        <PackCard pack={UPPER_MIDWEST_BUNDLE} badge="Featured · Best Value" buyLabel="Subscribe — $249/mo" />
      </div>

      <div className="state-tabs" role="tablist" aria-label="Data packs by state">
        {STATE_TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={tab === item.id}
            aria-controls={`packs-${item.id === "all" ? "wisconsin" : item.id}`}
            className={`state-tab${tab === item.id ? " is-active" : ""}`}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="state-group" id="packs-wisconsin" hidden={!show("wisconsin")}>
        <div className="pricing-grid">
          {WISCONSIN_PACKS.map((pack) => (
            <PackCard
              key={pack.id}
              pack={pack}
              badge="Wisconsin"
              buyLabel={pack.cadence === "one-time" ? "Buy Snapshot — $109" : `Subscribe — ${pack.price}/mo`}
            />
          ))}
        </div>
      </div>

      <div className="state-group" id="packs-minnesota" hidden={!show("minnesota")}>
        <div className="pricing-grid pricing-grid-two">
          {MINNESOTA_PACKS.map((pack) => (
            <PackCard
              key={pack.id}
              pack={pack}
              badge="Minnesota"
              buyLabel={pack.cadence === "one-time" ? "Buy Snapshot — $109" : "Subscribe — $149/mo"}
            />
          ))}
        </div>
      </div>

      <div className="state-group" id="packs-iowa" hidden={!show("iowa")}>
        <div className="pricing-grid pricing-grid-two">
          {IOWA_PACKS.map((pack) => (
            <PackCard
              key={pack.id}
              pack={pack}
              badge="Iowa"
              buyLabel={pack.cadence === "one-time" ? "Buy Snapshot — $69" : "Subscribe — $79/mo"}
            />
          ))}
        </div>
      </div>
    </>
  );
}
