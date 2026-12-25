"use client";

import { useState } from "react";
import { SCHEMA_GROUPS } from "@/lib/schemaDictionary";

export function DataDictionary() {
  const [activeId, setActiveId] = useState(SCHEMA_GROUPS[0]?.id ?? "keys");
  const active = SCHEMA_GROUPS.find((group) => group.id === activeId) ?? SCHEMA_GROUPS[0];

  return (
    <section className="section" id="schema">
      <div className="section-heading">
        <p className="eyebrow">Data Dictionary & Schema Spec</p>
        <h2>Join keys, parcel fields, and broker-feed signals.</h2>
        <p>
          Core parcel fields come from the Wisconsin commercial property, sales, and permit feeds.
          Portfolio and trigger signals are specified for the Broker / OEM feed. Exact per-column fill
          rates will be published after the enrichment run.
        </p>
      </div>
      <div className="schema-showcase">
      <figure className="map-figure schema-figure">
        <img
          src="/images/parcel-data-visual.png"
          alt="Isometric 3D neighborhood map tile with layered parcel data, teal boundaries, and location pins"
          width={1280}
          height={720}
          loading="lazy"
        />
        <figcaption className="coord-badge">
          <span className="coord-dot" aria-hidden="true" />
          parcel_uid · county_fips · layered enrichment
        </figcaption>
      </figure>
      <div className="glass schema-panel">
        <div className="schema-tabs" role="tablist" aria-label="Schema groups">
          {SCHEMA_GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={group.id === active.id}
              className={group.id === active.id ? "is-active" : ""}
              onClick={() => setActiveId(group.id)}
            >
              {group.label}
            </button>
          ))}
        </div>
        <p className="schema-kind">
          {active.kind === "core" ? "Core parcel fields" : "Enriched portfolio and trigger signals"}
        </p>
        <div className="table-scroll">
          <table className="data-table schema-table">
            <thead>
              <tr>
                <th>Column</th>
                <th>Type</th>
                <th>Source / coverage</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {active.fields.map((field) => (
                <tr key={field.name}>
                  <td>
                    <code>{field.name}</code>
                  </td>
                  <td>{field.type}</td>
                  <td>{field.source}</td>
                  <td>{field.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="schema-notes">
          <p>
            <strong>Clean Public-Record Feeds.</strong> The broker feed carries public-record property and
            owner fields and does not add phone numbers, email addresses, or skip-traced contacts.
          </p>
          <p>
            <strong>Custom Enriched / LLC-Unmasked Feeds.</strong> Additional enrichment, including
            LLC-unmasked ownership work, is available on request and is not part of the standard
            public-record feed.
          </p>
        </div>
      </div>
      </div>
    </section>
  );
}
