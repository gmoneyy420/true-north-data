export const CONTACT_EMAIL = "info@truenorthpm.xyz";

export const SINGLE_COUNTY_SCOPE =
  "Commercial parcels and recorded property sales are available for any Wisconsin county. Building permits currently cover Eau Claire County, with additional counties added on request.";

export const PACKS = [
  {
    id: "single-county",
    name: "Single County / Metro Monthly (WI)",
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
    name: "Wisconsin Statewide Monthly",
    price: "$199",
    cadence: "/ mo",
    featured: false,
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
    name: "Wisconsin Commercial Parcels Snapshot",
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


export type PackState = "bundle" | "wisconsin" | "minnesota" | "iowa";

export const UPPER_MIDWEST_BUNDLE = {
  id: "upper-midwest-bundle",
  state: "bundle",
  name: "Upper Midwest 3-State Pro Bundle — WI + MN + IA (Monthly)",
  price: "$299",
  cadence: "/ mo",
  featured: true,
  badge: "Featured · Best Value",
  summary:
    "One monthly subscription for Wisconsin, Minnesota, and Iowa: 333,598 unmasked commercial parcels, 12,200+ Minnesota commercial permits, and an automated weekly Iowa Secretary of State new LLC filings feed.",
  refresh: "Monthly parcel and permit refresh, plus weekly Iowa new LLC filings. Cancel anytime.",
  deliverables: [
    "333,598 unmasked commercial parcels across WI (72 counties), MN (35 counties), and IA (5 major counties)",
    "12,200+ Minneapolis and St. Paul commercial permits",
    "Automated weekly Iowa SOS new LLC filings feed",
    "CSV and Parquet delivery, with unmasked owner and entity fields from public records",
  ],
} as const;

export const MINNESOTA_PACKS = [
  {
    id: "minnesota-monthly",
    state: "minnesota",
    name: "Minnesota Commercial Parcels + Permits (Monthly)",
    price: "$179",
    cadence: "/ mo",
    featured: false,
    badge: "Minnesota",
    summary:
      "133,714 unmasked Minnesota commercial parcels across 35 counties, plus 12,200 Minneapolis and St. Paul 2025–2026 commercial permits.",
    refresh: "Monthly refresh. Cancel anytime.",
    deliverables: [
      "133,714 unmasked MN commercial parcels across 35 counties",
      "12,200 Minneapolis and St. Paul commercial permits, 2025–2026",
      "CSV and Parquet delivery",
      "Unmasked owner and entity fields from public records",
    ],
  },
  {
    id: "minnesota-snapshot",
    state: "minnesota",
    name: "Minnesota Commercial Parcels Snapshot (One-Time)",
    price: "$149",
    cadence: "one-time",
    featured: false,
    badge: "Minnesota",
    summary:
      "Full 133,714-row unmasked Minnesota commercial parcels snapshot across 35 counties, plus a data dictionary. No subscription.",
    refresh: "One-time snapshot.",
    deliverables: [
      "Full 133,714-row unmasked MN commercial parcels snapshot",
      "35 Minnesota counties",
      "Data dictionary",
      "CSV and Parquet delivery",
    ],
  },
] as const;

export const IOWA_PACKS = [
  {
    id: "iowa-monthly",
    state: "iowa",
    name: "Iowa Commercial Parcels + Weekly New LLCs (Monthly)",
    price: "$99",
    cadence: "/ mo",
    featured: false,
    badge: "Iowa",
    summary:
      "24,019 unmasked Iowa commercial parcels across 5 major counties, plus an automated weekly Iowa Secretary of State new LLC filings feed.",
    refresh: "Monthly parcel refresh and weekly new LLC filings. Cancel anytime.",
    deliverables: [
      "24,019 unmasked IA commercial parcels",
      "5 major counties: Linn, Scott, Johnson, Story, and Pottawattamie",
      "Automated weekly Iowa Secretary of State new LLC filings feed",
      "CSV and Parquet delivery",
    ],
  },
  {
    id: "iowa-snapshot",
    state: "iowa",
    name: "Iowa Commercial Parcels + 30-Day LLCs Snapshot (One-Time)",
    price: "$99",
    cadence: "one-time",
    featured: false,
    badge: "Iowa",
    summary:
      "24,019 unmasked Iowa commercial parcels plus 2,800 recent 30-day Iowa SOS new LLC formations and a data dictionary. No subscription.",
    refresh: "One-time snapshot.",
    deliverables: [
      "24,019 unmasked IA commercial parcels",
      "2,800 recent 30-day Iowa SOS new LLC formations",
      "Data dictionary",
      "CSV and Parquet delivery",
    ],
  },
] as const;

export const WISCONSIN_PACKS = PACKS;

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

export const CATALOG_OFFERS = [
  ...PACKS,
  UPPER_MIDWEST_BUNDLE,
  ...MINNESOTA_PACKS,
  ...IOWA_PACKS,
  BROKER_OFFER,
  CUSTOM_OFFER,
] as const;

export type PackId = (typeof CATALOG_OFFERS)[number]["id"];
export type PaidPackId =
  | (typeof PACKS)[number]["id"]
  | typeof UPPER_MIDWEST_BUNDLE.id
  | (typeof MINNESOTA_PACKS)[number]["id"]
  | (typeof IOWA_PACKS)[number]["id"];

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
  "upper-midwest-bundle": "https://buy.stripe.com/6oU14o3pEbXl7E8cdj00007",
  "minnesota-monthly": "https://buy.stripe.com/9B67sMgcq5yX6A47X300003",
  "minnesota-snapshot": "https://buy.stripe.com/6oU5kE3pE2mLbUob9f00004",
  "iowa-monthly": "https://buy.stripe.com/dRmfZi4tI1iH4rWfpv00005",
  "iowa-snapshot": "https://buy.stripe.com/fZu9AU2lA1iHcYs91700006",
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
  "upper-midwest-bundle": DEFAULT_STRIPE_LINKS["upper-midwest-bundle"],
  "minnesota-monthly": DEFAULT_STRIPE_LINKS["minnesota-monthly"],
  "minnesota-snapshot": DEFAULT_STRIPE_LINKS["minnesota-snapshot"],
  "iowa-monthly": DEFAULT_STRIPE_LINKS["iowa-monthly"],
  "iowa-snapshot": DEFAULT_STRIPE_LINKS["iowa-snapshot"],
};

export const THANK_YOU_PACKS = {
  "single-county": {
    name: "Single County / Metro Monthly (WI)",
    price: "$49/mo",
    delivery:
      `After checkout, email the Wisconsin county or Eau Claire–Chippewa metro you need to ${CONTACT_EMAIL} with your Stripe receipt. The monthly CSV pack is emailed within 1 business day, or immediately when automated fulfillment is available.`,
  },
  statewide: {
    name: "Wisconsin Statewide Monthly",
    price: "$199/mo",
    delivery:
      "The statewide monthly CSV pack, covering all 72 Wisconsin counties, is emailed within 1 business day, or immediately when automated fulfillment is available.",
  },
  snapshot: {
    name: "Wisconsin Commercial Parcels Snapshot",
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
  if (!(packId in STRIPE_LINKS)) return null;
  const value = STRIPE_LINKS[packId as PaidPackId].trim();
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
