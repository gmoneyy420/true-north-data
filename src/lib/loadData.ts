import { readFile } from "node:fs/promises";
import path from "node:path";
import countyRows from "@/data/wisconsin_commercial_summary_by_county.json";
import { parseCsv } from "./csv";

export type SampleLead = {
  lead_type: string;
  county: string;
  municipality: string;
  event_date: string;
  parcel_number: string;
  site_address: string;
  owner_or_buyer: string;
  owner_mailing_address: string;
  counterparty_seller: string;
  property_use_or_class: string;
  amount_usd: string;
  amount_meaning: string;
  details: string;
  source: string;
};

export type CountySummary = {
  county: string;
  commercial_parcels: number;
  parcels_with_site_address: number;
  distinct_owners: number;
  total_assessed_value: number;
  total_estimated_fair_market_value: number;
  median_assessed_value: number;
  total_gross_property_tax: number;
  owner_mailing_differs_from_site: number;
};

function toNumber(value: string): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export async function loadSampleLeads(): Promise<SampleLead[]> {
  const text = await readFile(
    path.join(process.cwd(), "public/data/SAMPLE_combined_property_leads.csv"),
    "utf8",
  );
  return parseCsv(text) as SampleLead[];
}

export async function loadCountySummaries(): Promise<{
  counties: CountySummary[];
  statewide: CountySummary | null;
}> {
  const rows = (countyRows as Record<string, string>[]).map((row) => ({
    county: row.county,
    commercial_parcels: toNumber(row.commercial_parcels),
    parcels_with_site_address: toNumber(row.parcels_with_site_address),
    distinct_owners: toNumber(row.distinct_owners),
    total_assessed_value: toNumber(row.total_assessed_value),
    total_estimated_fair_market_value: toNumber(row.total_estimated_fair_market_value),
    median_assessed_value: toNumber(row.median_assessed_value),
    total_gross_property_tax: toNumber(row.total_gross_property_tax),
    owner_mailing_differs_from_site: toNumber(row.owner_mailing_differs_from_site),
  }));
  return {
    counties: rows.filter((row) => row.county !== "WISCONSIN TOTAL"),
    statewide: rows.find((row) => row.county === "WISCONSIN TOTAL") ?? null,
  };
}
