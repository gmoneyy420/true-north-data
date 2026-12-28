import { TRIGGER_PACKS } from "@/lib/consumerPacks";
import { CONTACT_EMAIL, stripeCheckoutUrl } from "@/lib/packs";

const SITE = "https://truenorthdata.pro";

function offerFor(pack: { id: string; name: string; price: string; cadence: string; summary: string; checkout?: string }) {
  const checkout = pack.checkout ?? stripeCheckoutUrl(pack.id);
  const price = pack.price.replace(/[^0-9.]/g, "");
  return {
    "@type": "Product",
    name: pack.name,
    description: pack.summary,
    brand: { "@type": "Brand", name: "True North Data Services" },
    offers: {
      "@type": "Offer",
      url: checkout ?? `${SITE}/#datasets`,
      priceCurrency: "USD",
      price,
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price,
        priceCurrency: "USD",
        unitText: pack.cadence.includes("mo") ? "MONTH" : "ONE_TIME",
      },
    },
  };
}

export function CatalogJsonLd() {
  const products = TRIGGER_PACKS.map(offerFor);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE}/#organization`,
        name: "True North Data Services",
        url: SITE,
        email: CONTACT_EMAIL,
      },
      {
        "@type": "WebSite",
        "@id": `\${SITE}/#website`,
        name: "True North Data Services",
        url: `\${SITE}/`,
        publisher: { "@id": `\${SITE}/#organization` },
      },
      {
        "@type": "DataCatalog",
        "@id": `\${SITE}/#catalog`,
        name: "Nationwide Contractor Trigger Data Plans",
        url: `\${SITE}/`,
        publisher: { "@id": `\${SITE}/#organization` },
      },
      {
        "@type": "Dataset",
        "@id": `${SITE}/#dataset`,
        name: "Nationwide Contractor Trigger Data Feeds",
        description:
          "Ready-to-deliver weekly contractor trigger data covering all 50 states and DC: 33,642 US ZIP codes and 3,125 counties, stacked with NOAA severe storms, winter weather events, FEMA risk scores, and Census housing-age data, alongside metro parcel datasets. Delivered every Monday morning and filtered to the county, metro, or state entered at checkout. Delivered as CSV.",
        url: `${SITE}/`,
        creator: { "@id": `${SITE}/#organization` },
        publisher: { "@id": `${SITE}/#organization` },
        spatialCoverage: [
          { "@type": "AdministrativeArea", name: "United States" },
          { "@type": "AdministrativeArea", name: "District of Columbia" },
        ],
        keywords: [
          "homeowner intent data",
          "residential permits",
          "new movers",
          "building permits",
        ],
        distribution: [
          {
            "@type": "DataDownload",
            encodingFormat: "text/csv",
            contentUrl: `\${SITE}/samples/homeowner_triggers_austin_dallas_tx_sample_5.csv`,
            name: "Austin and Dallas homeowner trigger sample",
          },
          {
            "@type": "DataDownload",
            encodingFormat: "text/csv",
            contentUrl: `\${SITE}/samples/homeowner_triggers_chicago_cook_il_sample_5.csv`,
            name: "Chicago / Cook County homeowner trigger sample",
          },
          {
            "@type": "DataDownload",
            encodingFormat: "text/csv",
            contentUrl: `\${SITE}/samples/homeowner_triggers_columbus_cuyahoga_oh_sample_5.csv`,
            name: "Columbus and Cleveland homeowner trigger sample",
          },
          {
            "@type": "DataDownload",
            encodingFormat: "text/csv",
            contentUrl: `\${SITE}/samples/homeowner_triggers_denver_co_sample_5.csv`,
            name: "Denver homeowner trigger sample",
          },
        ],
      },
      ...products,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
