"use client";

import { useMemo, useState } from "react";
import type { SampleLead } from "@/lib/loadData";
import { stripeCheckoutUrl } from "@/lib/packs";
import { usePurchase } from "./PurchaseProvider";

const PAGE_SIZE = 10;

function formatAmount(value: string): string {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return value || "—";
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export function SamplePreview({ rows }: { rows: SampleLead[] }) {
  const { openOrder } = usePurchase();
  const statewideCheckout = stripeCheckoutUrl("statewide-monthly");
  const [query, setQuery] = useState("");
  const [leadType, setLeadType] = useState("all");
  const [county, setCounty] = useState("all");
  const [page, setPage] = useState(1);

  const leadTypes = useMemo(
    () => Array.from(new Set(rows.map((row) => row.lead_type))).sort(),
    [rows],
  );
  const counties = useMemo(() => Array.from(new Set(rows.map((row) => row.county))).sort(), [rows]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (leadType !== "all" && row.lead_type !== leadType) return false;
      if (county !== "all" && row.county !== county) return false;
      if (!needle) return true;
      return Object.values(row).some((value) => value.toLowerCase().includes(needle));
    });
  }, [rows, query, leadType, county]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function updateFilter(next: () => void) {
    next();
    setPage(1);
  }

  const unlockControl = statewideCheckout ? (
    <a className="btn btn-gold" href={statewideCheckout} target="_blank" rel="noopener noreferrer">
      Unlock Full Dataset
    </a>
  ) : (
    <button
      className="btn btn-gold"
      type="button"
      onClick={() => openOrder({ packId: "statewide-monthly" })}
    >
      Unlock Full Dataset
    </button>
  );

  return (
    <div className="preview-panel glass">
      <div className="preview-toolbar">
        <label>
          <span>Search sample rows</span>
          <input
            type="search"
            value={query}
            onChange={(event) => updateFilter(() => setQuery(event.target.value))}
            placeholder="Owner, municipality, parcel, or lead type"
          />
        </label>
        <label>
          <span>Lead type</span>
          <select value={leadType} onChange={(event) => updateFilter(() => setLeadType(event.target.value))}>
            <option value="all">All lead types</option>
            {leadTypes.map((type) => (
              <option key={type} value={type}>
                {type}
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
          <a className="btn btn-glass" href="/data/SAMPLE_combined_property_leads.csv" download>
            Download Free Sample CSV
          </a>
          {unlockControl}
          {statewideCheckout ? (
            <button
              className="btn btn-glass"
              type="button"
              onClick={() => openOrder({ packId: "statewide-monthly" })}
            >
              Request Invoice / Custom Quote
            </button>
          ) : null}
        </div>
      </div>
      <p className="preview-meta">
        Showing {filtered.length === 0 ? 0 : visible.length} of {filtered.length} matching rows from{" "}
        {rows.length} real sample leads.
      </p>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>Lead type</th>
              <th>County</th>
              <th>Municipality</th>
              <th>Date</th>
              <th>Site</th>
              <th>Owner or buyer</th>
              <th>Class / use</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr>
                <td colSpan={8}>No sample rows match that search or filter.</td>
              </tr>
            ) : null}
            {visible.map((row, index) => (
              <tr key={`${row.parcel_number}-${row.event_date}-${index}`}>
                <td>{row.lead_type}</td>
                <td>{row.county}</td>
                <td>{row.municipality}</td>
                <td>{row.event_date}</td>
                <td>{row.site_address || "—"}</td>
                <td>{row.owner_or_buyer}</td>
                <td>{row.property_use_or_class}</td>
                <td>
                  {formatAmount(row.amount_usd)}
                  <small>{row.amount_meaning}</small>
                </td>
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
        <p>The free sample is a 158-row preview. The full Upper Midwest packs include the complete files.</p>
        <div className="preview-actions">
          {unlockControl}
          {statewideCheckout ? (
            <button
              className="btn btn-glass"
              type="button"
              onClick={() => openOrder({ packId: "statewide-monthly" })}
            >
              Request Invoice / Custom Quote
            </button>
          ) : null}
          <a className="btn btn-glass" href="#datasets">
            Get Full Pack
          </a>
        </div>
      </div>
    </div>
  );
}
