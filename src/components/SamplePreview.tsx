"use client";

import { useMemo, useState } from "react";
import type { SampleParcel, SampleState } from "@/lib/loadData";
import { CONTACT_EMAIL, stripeCheckoutUrl } from "@/lib/packs";
import { SAMPLE_DOWNLOADS } from "@/lib/sampleDownloads";

const PAGE_SIZE = 10;

const STATE_TABS: {
  id: SampleState;
  label: string;
  packId: "statewide-monthly" | "minnesota-monthly" | "iowa-monthly";
  packName: string;
  unlockName: string;
  price: string;
}[] = [
  {
    id: "wisconsin",
    label: "Wisconsin",
    packId: "statewide-monthly",
    packName: "Wisconsin Statewide",
    unlockName: "Wisconsin Statewide",
    price: "$199/mo",
  },
  {
    id: "minnesota",
    label: "Minnesota",
    packId: "minnesota-monthly",
    packName: "Minnesota Commercial Parcels + Permits",
    unlockName: "Minnesota Pack",
    price: "$179/mo",
  },
  {
    id: "iowa",
    label: "Iowa",
    packId: "iowa-monthly",
    packName: "Iowa Commercial Parcels + Weekly New LLCs",
    unlockName: "Iowa Pack",
    price: "$99/mo",
  },
];

function formatAmount(value: string): string {
  const amount = Number(value);
  if (!Number.isFinite(amount) || value.trim() === "") return "—";
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export function SamplePreview({ samples }: { samples: Record<SampleState, SampleParcel[]> }) {
  const [state, setState] = useState<SampleState>("wisconsin");
  const [query, setQuery] = useState("");
  const [propertyClass, setPropertyClass] = useState("all");
  const [county, setCounty] = useState("all");
  const [page, setPage] = useState(1);

  const active = STATE_TABS.find((tab) => tab.id === state) ?? STATE_TABS[0];
  const rows = samples[state];
  const checkoutUrl = stripeCheckoutUrl(active.packId);

  const classes = useMemo(
    () => Array.from(new Set(rows.map((row) => row.property_class_label).filter(Boolean))).sort(),
    [rows],
  );
  const counties = useMemo(
    () => Array.from(new Set(rows.map((row) => row.county).filter(Boolean))).sort(),
    [rows],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (propertyClass !== "all" && row.property_class_label !== propertyClass) return false;
      if (county !== "all" && row.county !== county) return false;
      if (!needle) return true;
      return Object.values(row).some((value) => value.toLowerCase().includes(needle));
    });
  }, [rows, query, propertyClass, county]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function updateFilter(next: () => void) {
    next();
    setPage(1);
  }

  function selectState(next: SampleState) {
    setState(next);
    setQuery("");
    setPropertyClass("all");
    setCounty("all");
    setPage(1);
  }

  const unlockLabel = `Unlock ${active.unlockName} — ${active.price}`;
  const unlockControl = checkoutUrl ? (
    <a className="btn btn-gold" href={checkoutUrl} target="_blank" rel="noopener noreferrer">
      {unlockLabel}
    </a>
  ) : (
    <a className="btn btn-gold" href="#datasets">
      {unlockLabel}
    </a>
  );

  return (
    <div className="preview-panel glass">
      <div className="state-tabs" role="tablist" aria-label="Sample parcels by state">
        {STATE_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`sample-tab-${tab.id}`}
            aria-selected={state === tab.id}
            aria-controls="sample-preview-panel"
            className={`state-tab${state === tab.id ? " is-active" : ""}`}
            onClick={() => selectState(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div id="sample-preview-panel" role="tabpanel" aria-labelledby={`sample-tab-${state}`}>
        <div className="preview-toolbar">
          <label>
            <span>Search sample rows</span>
            <input
              type="search"
              value={query}
              onChange={(event) => updateFilter(() => setQuery(event.target.value))}
              placeholder="Owner, municipality, parcel, or address"
            />
          </label>
          <label>
            <span>Property class</span>
            <select
              value={propertyClass}
              onChange={(event) => updateFilter(() => setPropertyClass(event.target.value))}
            >
              <option value="all">All classes</option>
              {classes.map((label) => (
                <option key={label} value={label}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>County</span>
            <select value={county} onChange={(event) => updateFilter(() => setCounty(event.target.value))}>
              <option value="all">All sample counties</option>
              {counties.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <div className="preview-actions">
            <a className="btn btn-glass" href={SAMPLE_DOWNLOADS[state]} download>
              Download {active.label} sample CSV
            </a>
            {unlockControl}
          </div>
        </div>
        <p className="preview-meta">
          Showing {filtered.length === 0 ? 0 : visible.length} of {filtered.length} matching rows from{" "}
          {rows.length} unmasked {active.label} commercial parcel samples.
        </p>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>County</th>
                <th>Municipality</th>
                <th>Site</th>
                <th>Owner</th>
                <th>Class</th>
                <th>Assessed value</th>
              </tr>
            </thead>
            <tbody>
              {visible.length === 0 ? (
                <tr>
                  <td colSpan={6}>No sample rows match that search or filter.</td>
                </tr>
              ) : null}
              {visible.map((row, index) => (
                <tr key={`${row.parcel_id}-${row.site_address}-${index}`}>
                  <td>{row.county}</td>
                  <td>{row.municipality || "—"}</td>
                  <td>{row.site_address || "—"}</td>
                  <td>
                    {row.owner_name}
                    {row.owner_mailing_address ? <small>{row.owner_mailing_address}</small> : null}
                  </td>
                  <td>{row.property_class_label || "—"}</td>
                  <td>{formatAmount(row.total_assessed_value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="pager">
          <button
            className="btn btn-glass"
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setPage((value) => Math.max(1, value - 1))}
          >
            Previous
          </button>
          <p>
            Page {currentPage} of {pageCount}
          </p>
          <button
            className="btn btn-glass"
            type="button"
            disabled={currentPage >= pageCount}
            onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
          >
            Next
          </button>
        </div>
        <div className="preview-unlock">
          <p>
            This free {active.label} preview shows unmasked commercial parcel fields. Unlock the full{" "}
            {active.packName} pack for {active.price}, or compare every Upper Midwest pack in the catalog.
          </p>
          <div className="preview-actions">
            {unlockControl}
            <a className="btn btn-glass" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${active.packName} invoice request`)}`}>
              Request Invoice / Custom Quote
            </a>
            <a className="btn btn-glass" href="#datasets">
              See all packs
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
