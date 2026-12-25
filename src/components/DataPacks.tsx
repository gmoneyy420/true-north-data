"use client";

import { CONTACT_EMAIL, CUSTOM_OFFER, PACKS, stripeCheckoutUrl } from "@/lib/packs";
import { usePurchase } from "./PurchaseProvider";

export function DataPacks() {
  const { openOrder } = usePurchase();

  return (
    <>
      <p className="trust-bar glass">
        Secure checkout powered by Stripe • Cancel subscriptions anytime • Internal business use license •
        Direct support via <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
      <div className="pricing-grid">
        {PACKS.map((pack) => {
          const checkoutUrl = stripeCheckoutUrl(pack.id);
          return (
            <article className={`glass price-card${pack.featured ? " is-featured" : ""}`} key={pack.id}>
              <p className={`featured-badge${pack.featured ? "" : " is-placeholder"}`}>
                {pack.featured ? "Featured" : "Pack"}
              </p>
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
                    <a
                      className="btn btn-gold"
                      href={checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Buy Now
                    </a>
                    <button
                      className="btn btn-glass"
                      type="button"
                      onClick={() => openOrder({ packId: pack.id })}
                    >
                      Request Invoice / Custom Quote
                    </button>
                  </>
                ) : (
                  <button
                    className={`btn ${pack.featured ? "btn-gold" : "btn-glass"}`}
                    type="button"
                    onClick={() => openOrder({ packId: pack.id })}
                  >
                    Request Access / Invoice
                  </button>
                )}
              </div>
            </article>
          );
        })}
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
