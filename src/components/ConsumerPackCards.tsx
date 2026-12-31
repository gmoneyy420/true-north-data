import { CONSUMER_PACKS, type ConsumerPack } from "@/lib/consumerPacks";

function PackCard({ pack, className = "" }: { pack: ConsumerPack; className?: string }) {
  return (
    <article className={`glass price-card${pack.featured ? " is-featured" : ""}${className}`} id={pack.id}>
      <div className="price-card-main">
        <p className={`featured-badge${pack.featured ? "" : " is-state"}`}>{pack.badge}</p>
        <h3>{pack.name}</h3>
        <p className="price">
          <span>{pack.price}</span>
          <small>{pack.cadence}</small>
        </p>
        <p className="price-card-summary">{pack.summary}</p>
      </div>
      <ul>
        {pack.bullets.slice(0, 3).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="pack-actions">
        <a className="btn btn-gold" href={pack.checkout} target="_blank" rel="noopener noreferrer">
          {pack.buyLabel}
        </a>
      </div>
    </article>
  );
}

export function ConsumerPackCards({ packs, layout = "grid" }: { packs: ConsumerPack[]; layout?: "grid" | "lead" }) {
  if (layout === "lead" && packs.length === 4) {
    const [trial, ...rest] = packs;
    return (
      <div className="lead-pricing">
        <PackCard pack={trial} className=" lead-trial" />
        <div className="pricing-grid lead-pack-grid">
          {rest.map((pack) => (
            <PackCard pack={pack} key={pack.id} />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className={packs.length === 2 ? "pricing-grid consumer-pricing-grid" : "pricing-grid"}>
      {packs.map((pack) => (
        <PackCard pack={pack} key={pack.id} />
      ))}
    </div>
  );
}

export function consumerOfferJsonLd() {
  return CONSUMER_PACKS;
}
