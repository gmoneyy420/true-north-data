import { adminAuthorized, unauthorized } from "@/lib/adminAuth";
import { sql } from "@/lib/db";
import { isOrderStatus } from "@/lib/packs";
import { clientKey, tooMany } from "@/lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type OrderRow = {
  id: number;
  order_ref: string;
  pack_id: string;
  pack_name: string;
  county: string;
  name: string;
  email: string;
  company: string;
  notes: string;
  industry_geography: string;
  desired_fields: string;
  delivery_cadence: string;
  status: string;
  created_at: string;
};

type ContactRow = {
  id: number;
  name: string;
  email: string;
  company: string;
  message: string;
  created_at: string;
};

function guard(request: Request): Response | null {
  if (tooMany("admin", clientKey(request), 30)) {
    return Response.json({ ok: false, error: "Too many admin requests." }, { status: 429 });
  }
  if (!adminAuthorized(request)) return unauthorized();
  return null;
}

export async function GET(request: Request) {
  const blocked = guard(request);
  if (blocked) return blocked;

  try {
    const [orders, contacts] = await Promise.all([
      sql<OrderRow>(
        `select id, order_ref, pack_id, pack_name, county, name, email, company, notes,
                industry_geography, desired_fields, delivery_cadence, status, created_at
           from order_requests
          order by created_at desc`,
      ),
      sql<ContactRow>(
        `select id, name, email, company, message, created_at
           from contact_submissions
          order by created_at desc`,
      ),
    ]);
    return Response.json({ ok: true, orders, contacts });
  } catch {
    return Response.json({ ok: false, error: "Could not load submissions." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const blocked = guard(request);
  if (blocked) return blocked;

  let body: { orderRef?: unknown; status?: unknown };
  try {
    body = (await request.json()) as { orderRef?: unknown; status?: unknown };
  } catch {
    return Response.json({ ok: false, error: "Please send a valid status update." }, { status: 400 });
  }

  const orderRef = typeof body.orderRef === "string" ? body.orderRef.trim() : "";
  const status = typeof body.status === "string" ? body.status.trim() : "";
  if (!orderRef || !isOrderStatus(status)) {
    return Response.json(
      { ok: false, error: "Please provide an order reference and a valid status." },
      { status: 400 },
    );
  }

  try {
    const updated = await sql<{ order_ref: string; status: string }>(
      `update order_requests set status = $1 where order_ref = $2 returning order_ref, status`,
      [status, orderRef],
    );
    if (updated.length === 0) {
      return Response.json({ ok: false, error: "Order not found." }, { status: 404 });
    }
    return Response.json({ ok: true, order: updated[0] });
  } catch {
    return Response.json({ ok: false, error: "Could not update that order." }, { status: 500 });
  }
}
