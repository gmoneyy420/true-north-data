import { randomBytes } from "node:crypto";
import { sql } from "@/lib/db";
import { loadCountySummaries } from "@/lib/loadData";
import {
  CONTACT_EMAIL,
  METRO_OPTION,
  BROKER_LICENSE_LABELS,
  isBrokerDelivery,
  isBrokerFormat,
  isBrokerLicenseType,
  isDeliveryCadence,
  isPackId,
  packById,
} from "@/lib/packs";
import { clientKey, tooMany } from "@/lib/rateLimit";
import { notifyOrderWebhook } from "@/lib/webhook";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type OrderBody = {
  packId?: unknown;
  county?: unknown;
  name?: unknown;
  email?: unknown;
  company?: unknown;
  notes?: unknown;
  industryGeography?: unknown;
  desiredFields?: unknown;
  deliveryCadence?: unknown;
  brokerLicenseType?: unknown;
  brokerFormat?: unknown;
  brokerDelivery?: unknown;
  website?: unknown;
};

function asTrimmed(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\u0000/g, "").trim().slice(0, max);
}

function makeOrderRef(): string {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `TN-${stamp}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(length) && length > 20_000) {
    return Response.json({ ok: false, error: "That request is too large." }, { status: 413 });
  }

  if (tooMany("orders", clientKey(request), 6)) {
    return Response.json(
      { ok: false, error: "Please wait a few minutes before sending another order request." },
      { status: 429 },
    );
  }

  let body: OrderBody;
  try {
    body = (await request.json()) as OrderBody;
  } catch {
    return Response.json({ ok: false, error: "Please send a valid order request." }, { status: 400 });
  }

  if (asTrimmed(body.website, 200) !== "") {
    return Response.json({
      ok: true,
      orderRef: makeOrderRef(),
      message: `Thank you. We received your request and will follow up at the email you provided. You can also write to ${CONTACT_EMAIL}.`,
    });
  }

  const packId = asTrimmed(body.packId, 40);
  const pack = isPackId(packId) ? packById(packId) : undefined;
  const name = asTrimmed(body.name, 120);
  const email = asTrimmed(body.email, 254).toLowerCase();
  const company = asTrimmed(body.company, 160);
  const buyerNotes = asTrimmed(body.notes, 1600);
  let notes = buyerNotes;
  let county = asTrimmed(body.county, 80);
  let industryGeography = asTrimmed(body.industryGeography, 240);
  let desiredFields = asTrimmed(body.desiredFields, 2000);
  let deliveryCadence = asTrimmed(body.deliveryCadence, 40);
  const brokerLicenseType = asTrimmed(body.brokerLicenseType, 40);
  const brokerFormat = asTrimmed(body.brokerFormat, 20);
  const brokerDelivery = asTrimmed(body.brokerDelivery, 20);

  if (!pack) {
    return Response.json({ ok: false, error: "Please choose a data pack or custom request." }, { status: 400 });
  }
  if (name.length < 2) {
    return Response.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  if (pack.id === "single-county") {
    const { counties } = await loadCountySummaries();
    const allowed = new Set([...counties.map((row) => row.county), METRO_OPTION]);
    if (!allowed.has(county)) {
      return Response.json(
        { ok: false, error: "Please choose a Wisconsin county or the Eau Claire–Chippewa metro." },
        { status: 400 },
      );
    }
  } else {
    county = "";
  }

  if (pack.id === "custom-enrichment") {
    if (industryGeography.length < 3) {
      return Response.json(
        { ok: false, error: "Please describe the target industry or geography." },
        { status: 400 },
      );
    }
    if (desiredFields.length < 3) {
      return Response.json(
        { ok: false, error: "Please describe the fields or sources you need." },
        { status: 400 },
      );
    }
    if (!isDeliveryCadence(deliveryCadence)) {
      return Response.json(
        { ok: false, error: "Please choose one-time or recurring delivery." },
        { status: 400 },
      );
    }
  } else {
    industryGeography = "";
    desiredFields = "";
    deliveryCadence = "";
  }

  if (pack.id === "broker-oem") {
    if (!isBrokerLicenseType(brokerLicenseType)) {
      return Response.json({ ok: false, error: "Please choose a license type." }, { status: 400 });
    }
    if (!isBrokerFormat(brokerFormat)) {
      return Response.json({ ok: false, error: "Please choose CSV, Parquet, or JSONL." }, { status: 400 });
    }
    if (!isBrokerDelivery(brokerDelivery)) {
      return Response.json({ ok: false, error: "Please choose HTTPS, S3, or SFTP delivery." }, { status: 400 });
    }
    notes = [
      `License type: ${BROKER_LICENSE_LABELS[brokerLicenseType]}`,
      `Preferred format: ${brokerFormat}`,
      `Delivery: ${brokerDelivery}`,
      buyerNotes ? `Buyer notes: ${buyerNotes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  const orderRef = makeOrderRef();

  try {
    await sql(
      `insert into order_requests
        (order_ref, pack_id, pack_name, county, name, email, company, notes, industry_geography, desired_fields, delivery_cadence)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
      [
        orderRef,
        pack.id,
        pack.name,
        county,
        name,
        email,
        company,
        notes,
        industryGeography,
        desiredFields,
        deliveryCadence,
      ],
    );
  } catch {
    return Response.json(
      { ok: false, error: `We could not save your request. Please email ${CONTACT_EMAIL}.` },
      { status: 500 },
    );
  }

  notifyOrderWebhook({
    type: "order",
    orderRef,
    packId: pack.id,
    packName: pack.name,
    county,
    name,
    email,
    company,
    notes,
    industryGeography,
    desiredFields,
    deliveryCadence,
    brokerLicenseType: pack.id === "broker-oem" ? brokerLicenseType : "",
    brokerFormat: pack.id === "broker-oem" ? brokerFormat : "",
    brokerDelivery: pack.id === "broker-oem" ? brokerDelivery : "",
    status: "new",
  });

  return Response.json({
    ok: true,
    orderRef,
    message: `Thank you. Your request is saved. We will follow up at the email you provided. Keep this reference and write to ${CONTACT_EMAIL} if you need to add details.`,
  });
}

export async function GET() {
  return Response.json({ ok: false, error: "Method not allowed." }, { status: 405 });
}
