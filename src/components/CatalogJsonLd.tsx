import { CONSUMER_PACKS } from "@/lib/consumerPacks";
import {
  CONTACT_EMAIL,
  IOWA_PACKS,
  MINNESOTA_PACKS,
  PACKS,
  UPPER_MIDWEST_BUNDLE,
  stripeCheckoutUrl,
} from "@/lib/packs";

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
  const products = [...CONSUMER_PACKS, UPPER_MIDWEST_BUNDLE, ...PACKS, ...MINNESOTA_PACKS, ...IOWA_PACKS].map(offerFor);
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
        "@type": "Dataset",
        "@id": `${SITE}/#dataset`,
        name: "Homeowner Intent Trigger Lists — Residential Permits and Recent Homebuyers",
        description:
          "Exclusive opt-in homeowner quote leads for roofing, exteriors, HVAC, solar, and remodel contractors, plus weekly homeowner intent trigger lists of residential permits, recent homebuyers, and new movers in Wisconsin and Minnesota (43,655 verified records). Commercial parcel files for Wisconsin, Minnesota, and Iowa are available as a secondary add-on. Delivered as CSV.",
        url: `${SITE}/`,
        creator: { "@id": `${SITE}/#organization` },
        publisher: { "@id": `${SITE}/#organization` },
        spatialCoverage: [
          { "@type": "AdministrativeArea", name: "Wisconsin" },
          { "@type": "AdministrativeArea", name: "Minnesota" },
          { "@type": "AdministrativeArea", name: "Iowa" },
        ],
        keywords: [
          "homeowner intent data",
          "residential permits",
          "new movers",
          "commercial parcel data",
          "Wisconsin commercial parcels",
          "Minnesota commercial parcels",
          "Iowa commercial parcels",
          "building permits",
          "LLC filings",
        ],
        distribution: [
          {
            "@type": "DataDownload",
            encodingFormat: "text/csv",
            contentUrl: `${SITE}/data/SAMPLE_homeowner_intent_preview_30.csv`,
            name: "Homeowner intent trigger list preview",
          },
          {
            "@type": "DataDownload",
            encodingFormat: "text/csv",
            contentUrl: `${SITE}/data/wi_commercial_parcels_sample_50.csv`,
            name: "Wisconsin commercial parcel sample",
          },
          {
            "@type": "DataDownload",
            encodingFormat: "text/csv",
            contentUrl: `${SITE}/data/mn_commercial_parcels_sample.csv`,
            name: "Minnesota commercial parcel sample",
          },
          {
            "@type": "DataDownload",
            encodingFormat: "text/csv",
            contentUrl: `${SITE}/data/ia_commercial_parcels_sample_50.csv`,
            name: "Iowa commercial parcel sample",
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
