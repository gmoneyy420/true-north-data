export type SchemaField = {
  name: string;
  type: string;
  source: string;
  description: string;
};

export type SchemaGroup = {
  id: string;
  label: string;
  kind: "core" | "enriched";
  fields: SchemaField[];
};

export const SCHEMA_GROUPS: SchemaGroup[] = [
  {
    id: "keys",
    label: "Core join keys",
    kind: "core",
    fields: [
      {
        name: "parcel_uid",
        type: "string",
        source: "Broker feed key derived from county FIPS and the statewide parcel identifier",
        description:
          "Stable deterministic parcel key used to join snapshots and monthly deltas. Current internal-use files identify parcels with parcel_id and parcel_key.",
      },
      {
        name: "county_fips",
        type: "string",
        source: "Wisconsin county FIPS, 55001–55141",
        description:
          "Five-digit county code. Current internal-use files carry the county name; the broker feed includes the FIPS code beside it.",
      },
      {
        name: "parcel_id",
        type: "string",
        source: "Wisconsin Statewide Parcel Map V12",
        description: "County parcel identifier as published on the commercial parcel file.",
      },
      {
        name: "county_name",
        type: "string",
        source: "Wisconsin Statewide Parcel Map, DOR RETR, and permit portals",
        description: "Wisconsin county name. Source files use the column county.",
      },
    ],
  },
  {
    id: "property",
    label: "Property and valuation",
    kind: "core",
    fields: [
      {
        name: "site_address",
        type: "string",
        source: "Wisconsin Statewide Parcel Map and permit portals",
        description: "Public-record site address for the parcel or permit. Some source rows are blank.",
      },
      {
        name: "property_class",
        type: "string",
        source: "Wisconsin Statewide Parcel Map V12",
        description: "Parcel class code. The parcel file also carries property_class_label.",
      },
      {
        name: "assessed_value",
        type: "number",
        source: "Wisconsin Statewide Parcel Map V12 total_assessed_value",
        description: "Total assessed value from the annual tax roll.",
      },
      {
        name: "acres",
        type: "number",
        source: "Parcel deeded_acres and RETR acres",
        description: "Acreage as published on the parcel or sale record.",
      },
    ],
  },
  {
    id: "portfolio",
    label: "Owner and portfolio signals",
    kind: "enriched",
    fields: [
      {
        name: "owner_name_normalized",
        type: "string",
        source: "Normalized from public-record owner_name",
        description:
          "Broker-feed owner name after normalization. The current parcel file publishes owner_name and owner_name_2.",
      },
      {
        name: "owner_entity_type",
        type: "string",
        source: "Classified from the public-record owner name",
        description: "LLC, Corp, Trust, or Individual. Fill rates will be published after the enrichment run.",
      },
      {
        name: "properties_owned_count",
        type: "integer",
        source: "Statewide owner rollup",
        description: "Count of commercial parcels matched to the same normalized owner.",
      },
      {
        name: "total_portfolio_assessed_value",
        type: "number",
        source: "Statewide owner rollup",
        description: "Sum of assessed value across the matched owner portfolio.",
      },
      {
        name: "out_of_state_owner",
        type: "boolean",
        source: "Owner mailing address on the parcel file",
        description: "True when the public-record mailing address is outside Wisconsin.",
      },
      {
        name: "multi_county_owner",
        type: "boolean",
        source: "Statewide owner rollup",
        description: "True when the matched owner holds commercial parcels in more than one Wisconsin county.",
      },
    ],
  },
  {
    id: "triggers",
    label: "Trigger event signals",
    kind: "enriched",
    fields: [
      {
        name: "recent_sale_date",
        type: "date",
        source: "Wisconsin DOR Real Estate Transfer Returns",
        description: "Most recent recorded sale date matched to the parcel.",
      },
      {
        name: "recent_sale_price",
        type: "number",
        source: "Wisconsin DOR Real Estate Transfer Returns",
        description: "Sale price from the most recent matched transfer, when the source reports one.",
      },
      {
        name: "sold_last_90d",
        type: "boolean",
        source: "Wisconsin DOR Real Estate Transfer Returns",
        description: "True when a matched sale was recorded in the last 90 days.",
      },
      {
        name: "has_building_permit",
        type: "boolean",
        source: "Municipal building permit portals",
        description:
          "True when a matched permit is present. Building permits currently cover Eau Claire County, with additional counties added on request.",
      },
      {
        name: "permit_value_50k_plus",
        type: "boolean",
        source: "Municipal building permit portals",
        description: "True when a matched permit reports estimated cost of $50,000 or more.",
      },
      {
        name: "roof_hvac_remodel_permit",
        type: "boolean",
        source: "Municipal building permit portals",
        description: "True when a matched permit description indicates roof, HVAC, or remodel work.",
      },
    ],
  },
];
