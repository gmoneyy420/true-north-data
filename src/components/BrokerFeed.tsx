"use client";

import { BROKER_OFFER } from "@/lib/packs";
import { usePurchase } from "./PurchaseProvider";

export function BrokerFeed() {
  const { openOrder } = usePurchase();

  return (
    <section className="section" id="brokers">
      <div className="section-heading">
        <p className="eyebrow">Broker & OEM Data Feed Licensing</p>
        <h2>Redistribution rights for brokers, PropTech, and aggregators.</h2>
        <p>
          The $49 to $299 Upper Midwest packs are an Internal Business Use License. Broker and OEM customers
          need a separate license when the feed will be redistributed, embedded, or resold.
        </p>
      </div>
      <article className="glass broker-panel">
        <div className="broker-copy">
          <p className="featured-badge">Broker / OEM redistribution license</p>
          <h3>{BROKER_OFFER.name}</h3>
          <p className="price">
            <span>Starting at $750/mo</span>
            <small>or Custom Annual OEM License</small>
          </p>
          <p>{BROKER_OFFER.summary}</p>
          <p className="refresh-badge">Last Refreshed: December 2026</p>
          <p className="modal-copy">
            Public-record provenance: Wisconsin DOR Real Estate Transfer Returns, Wisconsin Statewide
            Parcel Map / County GIS, and Municipal Building Permit Portals. 100% public-record provenance
            for fast compliance clearance.
          </p>
        </div>
        <div className="license-compare">
          <div>
            <h4>Internal Business Use License</h4>
            <p>
              The ready-to-buy packs are for the buyer&apos;s own research, analysis, and outreach. They do
              not include redistribution or OEM resale rights.
            </p>
          </div>
          <div>
            <h4>Broker / OEM Redistribution License</h4>
            <p>
              A signed Broker / Enterprise OEM agreement grants commercial redistribution and OEM resale
              rights, scoped to the contracted volume and delivery terms.
            </p>
          </div>
        </div>
        <dl className="broker-specs">
          <div>
            <dt>Formats</dt>
            <dd>CSV, Apache Parquet, and JSONL</dd>
          </div>
          <div>
            <dt>Cadence</dt>
            <dd>
              Full Statewide Snapshot + Monthly Delta Feeds (added, updated, removed) keyed by
              deterministic parcel_uid and 5-digit county_fips
            </dd>
          </div>
          <div>
            <dt>Delivery</dt>
            <dd>Signed HTTPS / S3 / SFTP</dd>
          </div>
        </dl>
        <button
          className="btn btn-gold"
          type="button"
          onClick={() => openOrder({ packId: BROKER_OFFER.id })}
        >
          Request Broker / OEM License & Sample Schema
        </button>
      </article>
    </section>
  );
}
