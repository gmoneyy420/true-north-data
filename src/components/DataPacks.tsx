"use client";

import { useState } from "react";
import {
  CONTACT_EMAIL,
  CUSTOM_OFFER,
  IOWA_PACKS,
  MINNESOTA_PACKS,
  UPPER_MIDWEST_BUNDLE,
  WISCONSIN_PACKS,
  stripeCheckoutUrl,
} from "@/lib/packs";
import type { PackId } from "@/lib/packs";
import { usePurchase } from "./PurchaseProvider";

type CatalogPack = {
  id: string;
  name: string;
  price: string;
  cadence: string;
  featured: boolean;
  summary: string;
  refresh: string;
  deliverables: readonly string[];
  badge?: string;
};

const STATE_TABS = [
  { id: "all", label: "All states" },
  { id: "wisconsin", label: "Wisconsin" },
  { id: "minnesota", label: "Minnesota" },
  { id: "iowa", label: "Iowa" },
] as const;

type StateTab = (typeof STATE_TABS)[number]["id"];

function PackCard({
  pack,
  badge,
  buyLabel,
}: {
  pack: CatalogPack;
  badge: string;
  buyLabel: string;
}) {
  const { openOrder } = usePurchase();
  const checkoutUrl = stripeCheckoutUrl(pack.id);

  return (
    <article className={`glass price-card${pack.featured ? " is-featured" : ""}`}>
      <p className={`featured-badge${pack.featured ? "" : " is-state"}`}>{badge}</p>
      <p className="license-label">Internal Business Use License</p>
      <h3>{pack.name}</h3>
      <p className="price">
        <span>{pack.price}</span>
        <small>{pack.cadence}</small>
      </p>
      <p>{pack.summary}</p>
      <p className="pack-refresh">{pack.refresh}</p>
      <ul>
        {pack.deliverables.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="pack-actions">
        {checkoutUrl ? (
          <>
            <a className="btn btn-gold" href={checkoutUrl} target="_blank" rel="noopener noreferrer">
              {buyLabel}
            </a>
            <button
              className="btn btn-glass"
              type="button"
              onClick={() => openOrder({ packId: pack.id as PackId })}
            >
              Request Invoice / Custom Quote
            </button>
          </>
        ) : (
          <button
            className={`btn ${pack.featured ? "btn-gold" : "btn-glass"}`}
            type="button"
            onClick={() => openOrder({ packId: pack.id as PackId })}
          >
            Request Access / Invoice
          </button>
        )}
      </div>
    </article>
  );
}

export function DataPacks() {
  const { openOrder } = usePurchase();
  const [tab, setTab] = useState<StateTab>("all");

  const show = (state: Exclude<StateTab, "all">) => tab === "all" || tab === state;

  return (
    <>
      <p className="trust-bar glass">
        Secure checkout powered by Stripe • Cancel subscriptions anytime • Internal business use license •
        Direct support via <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>

      <div className="bundle-feature">
        <PackCard
          pack={UPPER_MIDWEST_BUNDLE}
          badge="Featured · Best Value"
          buyLabel="Subscribe — $299/mo"
        />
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
        <div className="state-group-heading">
          <p className="eyebrow">Wisconsin</p>
          <h3>Wisconsin packs</h3>
          <p>Single county, statewide monthly, and a one-time commercial parcels snapshot.</p>
        </div>
        <div className="pricing-grid">
          {WISCONSIN_PACKS.map((pack) => (
            <PackCard
              key={pack.id}
              pack={pack}
              badge="Wisconsin"
              buyLabel={pack.cadence === "one-time" ? "Buy Snapshot" : "Subscribe"}
            />
          ))}
        </div>
      </div>

      <div className="state-group" id="packs-minnesota" hidden={!show("minnesota")}>
        <div className="state-group-heading">
          <p className="eyebrow">Minnesota</p>
          <h3>Minnesota packs</h3>
          <p>133,714 unmasked commercial parcels across 35 counties, plus Minneapolis and St. Paul commercial permits.</p>
        </div>
        <div className="pricing-grid pricing-grid-two">
          {MINNESOTA_PACKS.map((pack) => (
            <PackCard
              key={pack.id}
              pack={pack}
              badge="Minnesota"
              buyLabel={pack.cadence === "one-time" ? "Buy Snapshot" : "Subscribe"}
            />
          ))}
        </div>
      </div>

      <div className="state-group" id="packs-iowa" hidden={!show("iowa")}>
        <div className="state-group-heading">
          <p className="eyebrow">Iowa</p>
          <h3>Iowa packs</h3>
          <p>24,019 unmasked commercial parcels across 5 major counties, plus Iowa Secretary of State new LLC filings.</p>
        </div>
        <div className="pricing-grid pricing-grid-two">
          {IOWA_PACKS.map((pack) => (
            <PackCard
              key={pack.id}
              pack={pack}
              badge="Iowa"
              buyLabel={pack.cadence === "one-time" ? "Buy Snapshot" : "Subscribe"}
            />
          ))}
        </div>
      </div>

      <article className="glass custom-offer" id="custom">
        <div>
          <p className="featured-badge">On request</p>
          <h3>{CUSTOM_OFFER.name}</h3>
          <p className="price">
            <span>{CUSTOM_OFFER.price}</span>
            <small>{CUSTOM_OFFER.cadence}</small>
          </p>
          <p>{CUSTOM_OFFER.summary}</p>
        </div>
        <ul>
          {CUSTOM_OFFER.deliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <button
          className="btn btn-gold"
          type="button"
          onClick={() => openOrder({ packId: CUSTOM_OFFER.id })}
        >
          Request Custom Quote
        </button>
      </article>
    </>
  );
}
