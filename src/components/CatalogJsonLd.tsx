import { TRIGGER_PACKS } from "@/lib/consumerPacks";
import { CONTACT_EMAIL } from "@/lib/packs";
import { HOME_FAQ } from "@/lib/faq";
import { SITE_URL as SITE, SEO_IMAGE } from "@/lib/seo";

const description =
  "Use the 100% free exterior construction bidding and estimator tool, measure roofs with aerial imagery, and find property leads across All 50 US States with Contractor Intelligence.";

export function CatalogJsonLd() {
  const offers = TRIGGER_PACKS.map((pack) => {
    const price = pack.price.replace(/[^0-9.]/g, "");
    return {
      "@type": "Offer",
      "@id": SITE + "/#offer-" + pack.id,
      name: pack.name,
      description: pack.summary,
      url: pack.checkout,
      price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      areaServed: "US",
      seller: { "@id": SITE + "/#organization" },
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price,
        priceCurrency: "USD",
        billingDuration: "P1M",
        unitCode: "MON",
        unitText: "MONTH",
      },
    };
  });

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": SITE + "/#organization",
        name: "True North Contractor Intelligence",
        url: SITE + "/",
        logo: SITE + "/images/true-north-icon.png",
        email: CONTACT_EMAIL,
        areaServed: "US",
      },
      {
        "@type": "WebSite",
        "@id": SITE + "/#website",
        name: "Contractor Intelligence",
        alternateName: "True North Contractor Intelligence",
        url: SITE + "/",
        inLanguage: "en-US",
        publisher: { "@id": SITE + "/#organization" },
        areaServed: "US",
      },
      {
        "@type": "SoftwareApplication",
        "@id": SITE + "/#software",
        name: "Contractor Intelligence",
        description,
        url: SITE + "/",
        image: SEO_IMAGE,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        areaServed: "US",
        provider: { "@id": SITE + "/#organization" },
        publisher: { "@id": SITE + "/#organization" },
        featureList: [
          "Roofing storm leads and weekly contractor data feeds",
          "100% free exterior construction bidding and estimator tool",
          "Aerial Roof Imaging & Satellite Roofline Measurement",
          "3 free lookups per day (customer name & address only — no phone number or email; sign-in required)",
          "AI Connector (MCP)",
        ],
        offers,
      },
      {
        "@type": "DataCatalog",
        "@id": SITE + "/#catalog",
        name: "Nationwide Contractor Trigger Data Plans",
        url: SITE + "/",
        publisher: { "@id": SITE + "/#organization" },
      },
      {
        "@type": "Dataset",
        "@id": SITE + "/#dataset",
        name: "Nationwide Contractor Trigger Data Feeds",
        description:
          "Weekly contractor trigger data covering All 50 US States: 33,642 US ZIP codes and 3,125 counties, with NOAA severe storms, winter weather events, FEMA risk scores, and Census housing-age data, plus GPS and aerial roof imaging signals. Delivered every Monday morning as CSV, filtered to the county, city, or state entered at checkout.",
        url: SITE + "/",
        creator: { "@id": SITE + "/#organization" },
        publisher: { "@id": SITE + "/#organization" },
        spatialCoverage: { "@type": "Place", name: "All 50 US States" },
        keywords: [
          "roofing storm leads",
          "residential permits",
          "new movers",
          "aerial roof measurement",
          "construction estimator",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": SITE + "/#faq",
        url: SITE + "/#faq",
        inLanguage: "en-US",
        mainEntity: HOME_FAQ.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).split('<').join(String.fromCharCode(92) + 'u003c') }}
    />
  );
}
