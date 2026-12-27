import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const BASE = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3000";
const OLD_CONTACT_DOMAIN = ["truenorth", "dataservices.com"].join("");

async function get(path) {
  return fetch(`${BASE}${path}`, { redirect: "manual" });
}

test("paid county summary CSV is not publicly downloadable", async () => {
  const response = await get("/data/wisconsin_commercial_summary_by_county.csv");
  assert.equal(response.status, 404);
});

test("free sample CSV remains publicly downloadable", async () => {
  const response = await get("/data/SAMPLE_combined_property_leads.csv");
  assert.equal(response.status, 200);
  const text = await response.text();
  const rows = text.trim().split(/\n/);
  assert.equal(rows.length, 159);
});

test("homepage renders live Stripe Buy Now links and keeps the invoice modal", async () => {
  const html = await (await get("/")).text();
  assert.match(html, /Buy Now/);
  assert.match(html, /Request Invoice \/ Custom Quote/);
  assert.match(html, /Instant Stripe Checkout or Invoice/);
  assert.match(html, /https:\/\/buy\.stripe\.com\/dRm28s3pEbXlbUocdj00000/);
  assert.match(html, /https:\/\/buy\.stripe\.com\/8x29AU5xM3qP7E82CJ00001/);
  assert.match(html, /https:\/\/buy\.stripe\.com\/5kQ9AU1hw0eD8Icb9f00002/);
  assert.match(html, /Request Broker \/ OEM License/);
  assert.match(html, /Unlock Full Dataset/);
  assert.match(html, /Get Full Pack/);
  assert.match(html, /Get this county(?:'|&#x27;)s full pack/);
  assert.match(html, /Unlock Statewide/);
  assert.match(html, /Eau Claire County/);
  assert.match(html, /Secure checkout powered by Stripe/);
  assert.match(html, /Internal Business Use License/);
  assert.match(html, /Brokers &amp; OEM|Brokers & OEM/);
  assert.match(html, /Starting at \$750\/mo/);
  assert.match(html, /Request Broker \/ OEM License &amp; Sample Schema|Request Broker \/ OEM License & Sample Schema/);
  assert.match(html, /parcel_uid/);
  assert.match(html, /county_fips/);
  assert.match(html, /Last Refreshed: December 2026/);
  assert.match(html, /Clean Public-Record Feeds/);
  assert.match(html, /Custom Enriched \/ LLC-Unmasked Feeds/);
  assert.doesNotMatch(html, /fill rate \d+%/i);
  assert.match(html, /href="\/terms"/);
  assert.match(html, /href="\/privacy"/);
  assert.match(html, /href="\/refunds"/);
  assert.doesNotMatch(html, /noindex/i);
  assert.doesNotMatch(html, /gumroad/i);
  assert.match(html, /sales@truenorthdata\.pro/);
  assert.equal(html.includes(OLD_CONTACT_DOMAIN), false);
});

test("legal, thank-you, robots, and sitemap pages are available", async () => {
  for (const path of [
    "/terms",
    "/privacy",
    "/refunds",
    "/thank-you",
    "/thank-you?pack=single-county",
    "/thank-you?pack=statewide",
    "/thank-you?pack=snapshot",
    "/admin/orders",
  ]) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.doesNotMatch(html, /\b\d{2,5}\s+[A-Z][a-z]+\s+(Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd)\b/);
    assert.match(html, /sales@truenorthdata\.pro/);
    assert.equal(html.includes(OLD_CONTACT_DOMAIN), false);
  }

  const robots = await (await get("/robots.txt")).text();
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Disallow: \/admin/);
  assert.match(robots, /Disallow: \/api\//);

  const single = await (await get("/thank-you?pack=single-county")).text();
  assert.match(single, /Single County \/ Metro Monthly/);
  assert.match(single, /Eau Claire/);
  const statewide = await (await get("/thank-you?pack=statewide")).text();
  assert.match(statewide, /Statewide Monthly/);
  const snapshot = await (await get("/thank-you?pack=snapshot")).text();
  assert.match(snapshot, /Statewide Commercial Parcels Snapshot/);
  assert.match(snapshot, /7-day data-quality guarantee/);
  assert.doesNotMatch(snapshot, /Subscriptions can be canceled anytime/);

  const terms = await (await get("/terms")).text();
  assert.match(terms, /Internal Business Use License/);
  assert.match(terms, /Commercial Redistribution \/ OEM Resale Rights/);
  assert.match(terms, /signed Broker \/ Enterprise OEM License Agreement/);

  const sitemap = await (await get("/sitemap.xml")).text();
  assert.match(sitemap, /https:\/\/true-north-data\.apps\.grok\.bot\//);
  assert.match(sitemap, /https:\/\/true-north-data\.apps\.grok\.bot\/terms/);
  assert.match(sitemap, /https:\/\/true-north-data\.apps\.grok\.bot\/privacy/);
  assert.match(sitemap, /https:\/\/true-north-data\.apps\.grok\.bot\/refunds/);
});

test("admin orders API fails closed without a valid token", async () => {
  const missing = await get("/api/admin/orders");
  assert.equal(missing.status, 401);

  const wrong = await fetch(`${BASE}/api/admin/orders`, {
    headers: { authorization: "Bearer wrong-token" },
  });
  assert.equal(wrong.status, 401);

  const patch = await fetch(`${BASE}/api/admin/orders`, {
    method: "PATCH",
    headers: { "content-type": "application/json", authorization: "Bearer wrong-token" },
    body: JSON.stringify({ orderRef: "TN-TEST", status: "paid" }),
  });
  assert.equal(patch.status, 401);
});

test("county explorer data still includes Dane County", async () => {
  const html = await (await get("/")).text();
  assert.match(html, /Dane/);
  assert.match(html, /13,693/);
});

test("broker OEM orders require license, format, and delivery", async () => {
  const missing = await fetch(`${BASE}/api/orders`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      packId: "broker-oem",
      name: "Broker Tester",
      email: "broker@example.com",
    }),
  });
  assert.equal(missing.status, 400);

  const saved = await fetch(`${BASE}/api/orders`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      packId: "broker-oem",
      name: "Broker Tester",
      email: "broker@example.com",
      company: "North Broker",
      brokerLicenseType: "commercial-redistribution",
      brokerFormat: "Parquet",
      brokerDelivery: "SFTP",
      notes: "Need a sample schema",
    }),
  });
  assert.equal(saved.status, 200);
  const payload = await saved.json();
  assert.equal(payload.ok, true);
  assert.match(payload.orderRef, /^TN-/);
});

test("source files no longer mention the old contact domain", async () => {
  const files = [
    "../src/lib/packs.ts",
    "../src/components/DataPacks.tsx",
    "../src/app/api/contact/route.ts",
    "../src/app/thank-you/page.tsx",
    "../src/app/terms/page.tsx",
    "../src/components/OrderModal.tsx",
    "../src/components/SiteFooter.tsx",
  ];
  for (const file of files) {
    const text = await readFile(new URL(file, import.meta.url), "utf8");
    assert.equal(text.includes(OLD_CONTACT_DOMAIN), false, file);
  }
  const packs = await readFile(new URL("../src/lib/packs.ts", import.meta.url), "utf8");
  assert.match(packs, /CONTACT_EMAIL = "sales@truenorthdata\.pro"/);
});

test("source files keep the paid summary out of public data", async () => {
  await assert.rejects(() => readFile(new URL("../public/data/wisconsin_commercial_summary_by_county.csv", import.meta.url)));
  const bundled = await readFile(
    new URL("../src/data/wisconsin_commercial_summary_by_county.json", import.meta.url),
    "utf8",
  );
  assert.match(bundled, /"county": "Dane"/);
});
