import { CONSUMER_PACKS, type ConsumerPack } from "@/lib/consumerPacks";

export function ConsumerPackCards({ packs }: { packs: ConsumerPack[] }) {
  return (
    <div className="pricing-grid">
      {packs.map((pack) => (
        <article className={`glass price-card${pack.featured ? " is-featured" : ""}`} key={pack.id} id={pack.id}>
          <p className={`featured-badge${pack.featured ? "" : " is-state"}`}>{pack.badge}</p>
          <h3>{pack.name}</h3>
          <p className="price">
            <span>{pack.price}</span>
            <small>{pack.cadence}</small>
          </p>
          <p>{pack.summary}</p>
          <ul>
            {pack.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="pack-actions">
            <a className="btn btn-gold" href={pack.checkout} target="_blank" rel="noopener noreferrer">
              {pack.buyLabel}
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

export function consumerOfferJsonLd() {
  return CONSUMER_PACKS;
}
