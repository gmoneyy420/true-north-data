import { sql } from "@/lib/db";
import { CONTACT_EMAIL } from "@/lib/packs";
import { clientKey, tooMany } from "@/lib/rateLimit";
import { notifyOrderWebhook } from "@/lib/webhook";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactBody = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  message?: unknown;
  website?: unknown;
};

function asTrimmed(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\u0000/g, "").trim().slice(0, max);
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(length) && length > 20_000) {
    return Response.json({ ok: false, error: "That request is too large." }, { status: 413 });
  }

  if (tooMany("contact", clientKey(request), 6)) {
    return Response.json(
      { ok: false, error: "Please wait a few minutes before sending another request." },
      { status: 429 },
    );
  }

  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return Response.json({ ok: false, error: "Please send a valid contact request." }, { status: 400 });
  }

  if (asTrimmed(body.website, 200) !== "") {
    return Response.json({
      ok: true,
      message: "Thank you. Your request has been received. We will reply by email.",
    });
  }

  const name = asTrimmed(body.name, 120);
  const email = asTrimmed(body.email, 254).toLowerCase();
  const company = asTrimmed(body.company, 160);
  const message = asTrimmed(body.message, 4000);

  if (name.length < 2) {
    return Response.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 10) {
    return Response.json(
      { ok: false, error: "Please include a short message about the data you need." },
      { status: 400 },
    );
  }

  try {
    await sql(
      "insert into contact_submissions (name, email, company, message) values ($1, $2, $3, $4)",
      [name, email, company, message],
    );
  } catch {
    return Response.json(
      { ok: false, error: `We could not save your request. Please email ${CONTACT_EMAIL}.` },
      { status: 500 },
    );
  }

  notifyOrderWebhook({
    type: "contact",
    name,
    email,
    company,
    message,
  });

  return Response.json({
    ok: true,
    message: "Thank you. Your request has been received. We will reply by email.",
  });
}

export async function GET() {
  return Response.json({ ok: false, error: "Method not allowed." }, { status: 405 });
}
