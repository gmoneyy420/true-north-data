"use client";

import { useMemo, useState } from "react";
import type { CountySummary } from "@/lib/loadData";
import { stripeCheckoutUrl } from "@/lib/packs";
import { usePurchase } from "./PurchaseProvider";

function formatNumber(value: number): string {
  return value.toLocaleString("en-US");
}

function formatMoney(value: number): string {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

export function CountyExplorer({
  counties,
  statewide,
}: {
  counties: CountySummary[];
  statewide: CountySummary | null;
}) {
  const { openOrder } = usePurchase();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(counties[0]?.county ?? "");
  const countyCheckout = stripeCheckoutUrl("single-county");
  const statewideCheckout = stripeCheckoutUrl("statewide-monthly");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return counties;
    return counties.filter((row) => row.county.toLowerCase().includes(needle));
  }, [counties, query]);

  const active =
    filtered.find((row) => row.county === selected) ?? filtered[0] ?? null;

  return (
    <div className="county-explorer">
      <div className="county-toolbar glass">
        <label>
          <span>Search Wisconsin counties</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Type a county name, such as Dane or Eau Claire"
          />
        </label>
        {statewide ? (
          <p className="county-total">
            Statewide total: <strong>{formatNumber(statewide.commercial_parcels)}</strong> commercial parcels
            across 72 counties
          </p>
        ) : null}
      </div>
      <div className="county-layout">
        <div className="county-list glass" role="listbox" aria-label="Wisconsin counties">
          {filtered.map((row) => (
            <button
              key={row.county}
              type="button"
              role="option"
              aria-selected={active?.county === row.county}
              className={active?.county === row.county ? "is-active" : ""}
              onClick={() => setSelected(row.county)}
            >
              <span>{row.county}</span>
              <strong>{formatNumber(row.commercial_parcels)}</strong>
            </button>
          ))}
          {filtered.length === 0 ? <p className="empty-note">No county matches that search.</p> : null}
        </div>
        {filtered.length === 0 ? (
          <article className="county-detail glass">
            <p className="eyebrow">County coverage</p>
            <h3>No matching county</h3>
            <p className="empty-note">Try another Wisconsin county name.</p>
          </article>
        ) : active ? (
          <article className="county-detail glass">
            <p className="eyebrow">County coverage</p>
            <h3>{active.county} County</h3>
            <dl>
              <div>
                <dt>Commercial parcels</dt>
                <dd>{formatNumber(active.commercial_parcels)}</dd>
              </div>
              <div>
                <dt>Parcels with site address</dt>
                <dd>{formatNumber(active.parcels_with_site_address)}</dd>
              </div>
              <div>
                <dt>Distinct owners</dt>
                <dd>{formatNumber(active.distinct_owners)}</dd>
              </div>
              <div>
                <dt>Absentee / mailing differs</dt>
                <dd>{formatNumber(active.owner_mailing_differs_from_site)}</dd>
              </div>
              <div>
                <dt>Total assessed value</dt>
                <dd>{formatMoney(active.total_assessed_value)}</dd>
              </div>
              <div>
                <dt>Estimated fair market value</dt>
                <dd>{formatMoney(active.total_estimated_fair_market_value)}</dd>
              </div>
              <div>
                <dt>Median assessed value</dt>
                <dd>{formatMoney(active.median_assessed_value)}</dd>
              </div>
              <div>
                <dt>Gross property tax</dt>
                <dd>
                  {active.total_gross_property_tax > 0
                    ? formatMoney(active.total_gross_property_tax)
                    : "Not reported"}
                </dd>
              </div>
            </dl>
            <div className="county-cta">
              {countyCheckout ? (
                <a className="btn btn-gold" href={countyCheckout} target="_blank" rel="noopener noreferrer">
                  Get this county&apos;s full pack — $49/mo
                </a>
              ) : (
                <button
                  className="btn btn-gold"
                  type="button"
                  onClick={() => openOrder({ packId: "single-county", county: active.county })}
                >
                  Get this county&apos;s full pack — $49/mo
                </button>
              )}
              {statewideCheckout ? (
                <a
                  className="btn btn-glass"
                  href={statewideCheckout}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Unlock Statewide — $199/mo
                </a>
              ) : (
                <button
                  className="btn btn-glass"
                  type="button"
                  onClick={() => openOrder({ packId: "statewide-monthly" })}
                >
                  Unlock Statewide — $199/mo
                </button>
              )}
              {countyCheckout || statewideCheckout ? (
                <button
                  className="text-button"
                  type="button"
                  onClick={() =>
                    openOrder(
                      countyCheckout
                        ? { packId: "single-county", county: active.county }
                        : { packId: "statewide-monthly" },
                    )
                  }
                >
                  Request Invoice / Custom Quote
                </button>
              ) : null}
            </div>
          </article>
        ) : null}
      </div>
    </div>
  );
}
