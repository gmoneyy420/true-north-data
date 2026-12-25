export const CONTACT_EMAIL = "info@truenorthpm.xyz";

export const SINGLE_COUNTY_SCOPE =
  "Commercial parcels and recorded property sales are available for any Wisconsin county. Building permits currently cover Eau Claire County, with additional counties added on request.";

export const PACKS = [
  {
    id: "single-county",
    name: "Single County / Metro Monthly",
    price: "$49",
    cadence: "/ mo",
    featured: false,
    summary:
      "Monthly CSV pack for one Wisconsin county or the Eau Claire–Chippewa metro. Commercial parcels and recorded property sales are available for any Wisconsin county. Building permits currently cover Eau Claire County, with additional counties added on request.",
    refresh: "Refreshed on the 5th of each month. Cancel anytime.",
    deliverables: [
      "CSV files ready for Excel or Google Sheets",
      "Recorded property sales for the selected county from WI DOR Real Estate Transfer Returns, with an arm's-length sale flag",
      "Commercial parcels for the selected county",
      "Issued building permits currently cover Eau Claire County; additional counties are added on request",
    ],
  },
  {
    id: "statewide-monthly",
    name: "Statewide Monthly",
    price: "$199",
    cadence: "/ mo",
    featured: true,
    summary:
      "Monthly CSV pack for all 72 Wisconsin counties: statewide property sales, the full statewide commercial parcel file, and the county-by-county summary.",
    refresh: "Refreshed on the 5th of each month. Cancel anytime.",
    deliverables: [
      "CSV files ready for Excel or Google Sheets",
      "Statewide recorded property sales across all 72 counties",
      "175,865 commercial parcels from WI Statewide Parcel Map V12",
      "County-by-county commercial summary rollup",
    ],
  },
  {
    id: "commercial-snapshot",
    name: "Statewide Commercial Parcels Snapshot",
    price: "$149",
    cadence: "one-time",
    featured: false,
    summary:
      "The full statewide commercial parcel file plus the county summary CSV. No subscription.",
    refresh: "One-time snapshot. Parcel data follows the annual tax roll (V12, 2026).",
    deliverables: [
      "commercial_parcels_wisconsin_statewide.csv — 175,865 parcels, 72 counties",
      "wisconsin_commercial_summary_by_county.csv — one row per county plus a statewide total",
      "CSV format, cleaned and deduplicated",
      "Source: Wisconsin Statewide Parcel Map V12, 2026",
    ],
  },
] as const;

export const BROKER_OFFER = {
  id: "broker-oem",
  name: "Broker & Enterprise / OEM Feed",
  price: "Starting at $750/mo",
  cadence: "or Custom Annual OEM License",
  featured: false,
  summary:
    "Commercial redistribution and OEM resale rights for data brokers, PropTech platforms, and enterprise aggregators. Volume and redistribution rights are scoped by contract.",
  refresh: "Full statewide snapshot plus monthly delta feeds. Last refreshed December 2026.",
  deliverables: [
    "CSV, Apache Parquet, and JSONL delivery",
    "Full statewide snapshot plus monthly added, updated, and removed deltas",
    "Signed HTTPS, S3, or SFTP delivery",
    "Commercial redistribution / OEM resale rights under a signed license",
  ],
} as const;

export const CUSTOM_OFFER = {
  id: "custom-enrichment",
  name: "Custom Data Pull & Enrichment",
  price: "Custom Quote",
  cadence: "one-time or recurring",
  featured: false,
  summary:
    "Bespoke public-record pulls, B2B lead list enrichment, multi-source deduplication, custom schemas, and one-time or recurring delivery for any B2B niche or region.",
  refresh: "Scoped to your sources, geography, and cadence.",
  deliverables: [
    "Bespoke public-record pulls for a target industry or geography",
    "B2B lead list enrichment against the fields you actually use",
    "Multi-source deduplication and custom schemas",
    "One-time delivery or a recurring refresh pipeline",
  ],
} as const;

export const CATALOG_OFFERS = [...PACKS, BROKER_OFFER, CUSTOM_OFFER] as const;

export type PackId = (typeof CATALOG_OFFERS)[number]["id"];
export type PaidPackId = (typeof PACKS)[number]["id"];

export const DELIVERY_CADENCES = ["one-time", "recurring"] as const;
export type DeliveryCadence = (typeof DELIVERY_CADENCES)[number];

export const ORDER_STATUSES = ["new", "invoiced", "paid", "delivered"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const METRO_OPTION = "Eau Claire–Chippewa Metro";

export const BROKER_LICENSE_TYPES = [
  "internal-enterprise",
  "commercial-redistribution",
] as const;
export type BrokerLicenseType = (typeof BROKER_LICENSE_TYPES)[number];

export const BROKER_FORMATS = ["CSV", "Parquet", "JSONL"] as const;
export type BrokerFormat = (typeof BROKER_FORMATS)[number];

export const BROKER_DELIVERIES = ["HTTPS", "S3", "SFTP"] as const;
export type BrokerDelivery = (typeof BROKER_DELIVERIES)[number];

export const BROKER_LICENSE_LABELS: Record<BrokerLicenseType, string> = {
  "internal-enterprise": "Internal Enterprise",
  "commercial-redistribution": "Commercial Redistribution / OEM Resale",
};

const DEFAULT_STRIPE_LINKS: Record<PaidPackId, string> = {
  "single-county": "https://buy.stripe.com/dRm28s3pEbXlbUocdj00000",
  "statewide-monthly": "https://buy.stripe.com/8x29AU5xM3qP7E82CJ00001",
  "commercial-snapshot": "https://buy.stripe.com/5kQ9AU1hw0eD8Icb9f00002",
};

function resolveStripeLink(override: string | undefined, fallback: string): string {
  const value = override?.trim() ?? "";
  return isStripePaymentLink(value) ? value : fallback;
}

const STRIPE_LINKS: Record<PaidPackId, string> = {
  "single-county": resolveStripeLink(
    process.env.NEXT_PUBLIC_STRIPE_LINK_SINGLE_COUNTY,
    DEFAULT_STRIPE_LINKS["single-county"],
  ),
  "statewide-monthly": resolveStripeLink(
    process.env.NEXT_PUBLIC_STRIPE_LINK_STATEWIDE,
    DEFAULT_STRIPE_LINKS["statewide-monthly"],
  ),
  "commercial-snapshot": resolveStripeLink(
    process.env.NEXT_PUBLIC_STRIPE_LINK_SNAPSHOT,
    DEFAULT_STRIPE_LINKS["commercial-snapshot"],
  ),
};

export const THANK_YOU_PACKS = {
  "single-county": {
    name: "Single County / Metro Monthly",
    price: "$49/mo",
    delivery:
      `After checkout, email the Wisconsin county or Eau Claire–Chippewa metro you need to ${CONTACT_EMAIL} with your Stripe receipt. The monthly CSV pack is emailed within 1 business day, or immediately when automated fulfillment is available.`,
  },
  statewide: {
    name: "Statewide Monthly",
    price: "$199/mo",
    delivery:
      "The statewide monthly CSV pack, covering all 72 Wisconsin counties, is emailed within 1 business day, or immediately when automated fulfillment is available.",
  },
  snapshot: {
    name: "Statewide Commercial Parcels Snapshot",
    price: "$149 one-time",
    delivery:
      "The one-time statewide commercial parcel file and county summary are emailed within 1 business day, or immediately when automated fulfillment is available.",
  },
} as const;

export function thankYouPack(value: string | undefined) {
  if (value === "single-county" || value === "statewide" || value === "snapshot") {
    return THANK_YOU_PACKS[value];
  }
  return null;
}

export function isStripePaymentLink(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" && url.hostname === "buy.stripe.com" && url.pathname.length > 1;
  } catch {
    return false;
  }
}

export function stripeCheckoutUrl(packId: string): string | null {
  if (packId !== "single-county" && packId !== "statewide-monthly" && packId !== "commercial-snapshot") {
    return null;
  }
  const value = STRIPE_LINKS[packId].trim();
  return isStripePaymentLink(value) ? value : null;
}

export function anyStripeCheckout(): boolean {
  return PACKS.some((pack) => stripeCheckoutUrl(pack.id) !== null);
}

export const SALE_COLUMNS = [
  "county",
  "municipality",
  "document_number",
  "recorded_date",
  "conveyance_date",
  "document_type",
  "conveyance_type",
  "parcel_number",
  "parcel_key",
  "physical_address",
  "property_type",
  "property_use",
  "property_use_subtype",
  "seller_grantor",
  "seller_type",
  "buyer_grantee",
  "buyer_type",
  "buyer_mailing_address",
  "sale_price",
  "estimated_value_if_exempt",
  "transfer_fee",
  "fee_exemption",
  "acres",
  "source_month",
  "arms_length_sale",
  "source",
];

export const PARCEL_COLUMNS = [
  "record_id",
  "county",
  "municipality",
  "parcel_id",
  "parcel_key",
  "state_id",
  "site_address",
  "site_zip",
  "owner_name",
  "owner_name_2",
  "owner_mailing_address",
  "property_class",
  "property_class_label",
  "total_assessed_value",
  "land_value",
  "improvement_value",
  "estimated_fair_market_value",
  "gross_property_tax",
  "deeded_acres",
  "tax_roll_year",
  "latitude",
  "longitude",
  "owner_mailing_differs_from_site",
  "source",
];

export const PERMIT_COLUMNS = [
  "county",
  "municipality",
  "permit_number",
  "report_type",
  "parcel_number",
  "parcel_key",
  "site_address",
  "issued_date",
  "owner_or_applicant",
  "contractor",
  "estimated_cost",
  "project_description",
  "source_file",
  "source",
];

export const SUMMARY_COLUMNS = [
  "county",
  "commercial_parcels",
  "parcels_with_site_address",
  "distinct_owners",
  "total_assessed_value",
  "total_estimated_fair_market_value",
  "median_assessed_value",
  "total_gross_property_tax",
  "owner_mailing_differs_from_site",
];

export const SAMPLE_COLUMNS = [
  "lead_type",
  "county",
  "municipality",
  "event_date",
  "parcel_number",
  "site_address",
  "owner_or_buyer",
  "owner_mailing_address",
  "counterparty_seller",
  "property_use_or_class",
  "amount_usd",
  "amount_meaning",
  "details",
  "source",
];

export function isPackId(value: string): value is PackId {
  return CATALOG_OFFERS.some((pack) => pack.id === value);
}

export function packById(id: string) {
  return CATALOG_OFFERS.find((pack) => pack.id === id);
}

export function isDeliveryCadence(value: string): value is DeliveryCadence {
  return DELIVERY_CADENCES.includes(value as DeliveryCadence);
}

export function isOrderStatus(value: string): value is OrderStatus {
  return ORDER_STATUSES.includes(value as OrderStatus);
}

export function isBrokerLicenseType(value: string): value is BrokerLicenseType {
  return BROKER_LICENSE_TYPES.includes(value as BrokerLicenseType);
}

export function isBrokerFormat(value: string): value is BrokerFormat {
  return BROKER_FORMATS.includes(value as BrokerFormat);
}

export function isBrokerDelivery(value: string): value is BrokerDelivery {
  return BROKER_DELIVERIES.includes(value as BrokerDelivery);
}
