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

export type SampleState = "wisconsin" | "minnesota" | "iowa";

export type SampleParcel = {
  state: SampleState;
  county: string;
  municipality: string;
  parcel_id: string;
  site_address: string;
  owner_name: string;
  owner_mailing_address: string;
  property_class_label: string;
  total_assessed_value: string;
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

const SAMPLE_FILES: Record<SampleState, string> = {
  wisconsin: "wi_commercial_parcels_sample_50.csv",
  minnesota: "mn_commercial_parcels_sample.csv",
  iowa: "ia_commercial_parcels_sample_50.csv",
};

function toNumber(value: string): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function spreadByCounty(rows: SampleParcel[]): SampleParcel[] {
  const groups = new Map<string, SampleParcel[]>();
  for (const row of rows) {
    const key = row.county || "Unknown";
    const group = groups.get(key) ?? [];
    group.push(row);
    groups.set(key, group);
  }
  const counties = Array.from(groups.keys());
  const spread: SampleParcel[] = [];
  let remaining = rows.length;
  while (remaining > 0) {
    for (const county of counties) {
      const next = groups.get(county)?.shift();
      if (!next) continue;
      spread.push(next);
      remaining -= 1;
    }
  }
  return spread;
}

function toSampleParcel(state: SampleState, row: Record<string, string>): SampleParcel {
  return {
    state,
    county: row.county ?? "",
    municipality: row.municipality ?? "",
    parcel_id: row.parcel_id ?? row.parcel_uid ?? "",
    site_address: row.site_address ?? "",
    owner_name: row.owner_name ?? "",
    owner_mailing_address: row.owner_mailing_address ?? "",
    property_class_label: row.property_class_label ?? row.property_class ?? "",
    total_assessed_value: row.total_assessed_value ?? "",
  };
}

export async function loadSampleLeads(): Promise<SampleLead[]> {
  const text = await readFile(
    path.join(process.cwd(), "public/data/SAMPLE_combined_property_leads.csv"),
    "utf8",
  );
  return parseCsv(text) as SampleLead[];
}

export async function loadParcelSamples(): Promise<Record<SampleState, SampleParcel[]>> {
  const entries = await Promise.all(
    (Object.keys(SAMPLE_FILES) as SampleState[]).map(async (state) => {
      const text = await readFile(path.join(process.cwd(), "public/data", SAMPLE_FILES[state]), "utf8");
      const rows = spreadByCounty(parseCsv(text).map((row) => toSampleParcel(state, row)));
      return [state, rows] as const;
    }),
  );
  return Object.fromEntries(entries) as Record<SampleState, SampleParcel[]>;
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
