"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/packs";

type OrderRow = {
  order_ref: string;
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

const TOKEN_KEY = "tn-admin-token";

function csvEscape(value: string): string {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

export function AdminOrders() {
  const [token, setToken] = useState("");
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [contacts, setContacts] = useState<ContactRow[]>([]);
  const [message, setMessage] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem(TOKEN_KEY) ?? "";
    if (!saved) return;
    setToken(saved);
    void load(saved);
    // Restore the session token once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const authHeaders = useMemo(
    () => ({
      authorization: `Bearer ${token}`,
      "content-type": "application/json",
    }),
    [token],
  );

  async function load(nextToken = token) {
    const response = await fetch("/api/admin/orders", {
      headers: { authorization: `Bearer ${nextToken}` },
    });
    const payload = (await response.json().catch(() => null)) as
      | { ok?: boolean; orders?: OrderRow[]; contacts?: ContactRow[]; error?: string }
      | null;
    if (!response.ok || !payload?.ok) {
      setLoaded(false);
      setOrders([]);
      setContacts([]);
      setMessage(payload?.error ?? "Unauthorized");
      return;
    }
    sessionStorage.setItem(TOKEN_KEY, nextToken);
    setOrders(payload.orders ?? []);
    setContacts(payload.contacts ?? []);
    setLoaded(true);
    setMessage("");
  }

  async function onUnlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextToken = token.trim();
    if (!nextToken) {
      setMessage("Enter the admin token.");
      return;
    }
    await load(nextToken);
  }

  async function updateStatus(orderRef: string, status: OrderStatus) {
    const response = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: authHeaders,
      body: JSON.stringify({ orderRef, status }),
    });
    const payload = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!response.ok || !payload?.ok) {
      setMessage(payload?.error ?? "Could not update that order.");
      return;
    }
    setOrders((current) =>
      current.map((order) => (order.order_ref === orderRef ? { ...order, status } : order)),
    );
  }

  function exportCsv() {
    const header = [
      "order_ref",
      "status",
      "pack_name",
      "county",
      "name",
      "email",
      "company",
      "notes",
      "industry_geography",
      "desired_fields",
      "delivery_cadence",
      "created_at",
    ];
    const lines = [
      header.join(","),
      ...orders.map((order) =>
        header.map((key) => csvEscape(String(order[key as keyof OrderRow] ?? ""))).join(","),
      ),
    ];
    const blob = new Blob([`${lines.join("\n")}\n`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "true-north-orders.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="section admin-page">
      <div className="section-heading">
        <p className="eyebrow">Owner tools</p>
        <h1>Orders and contact requests</h1>
        <p>Enter the admin token to review submissions. The token stays in this browser session only.</p>
      </div>

      {!loaded ? (
        <form className="glass contact-form admin-unlock" onSubmit={onUnlock}>
          <label>
            <span>Admin token</span>
            <input
              type="password"
              value={token}
              onChange={(event) => setToken(event.target.value)}
              autoComplete="off"
            />
          </label>
          <button className="btn btn-gold" type="submit">
            View submissions
          </button>
          {message ? <p className="form-status is-error">{message}</p> : null}
        </form>
      ) : (
        <div className="admin-stack">
          <div className="admin-toolbar">
            <button className="btn btn-gold" type="button" onClick={exportCsv}>
              Export orders CSV
            </button>
            <button className="btn btn-glass" type="button" onClick={() => void load()}>
              Refresh
            </button>
          </div>
          {message ? <p className="form-status is-error">{message}</p> : null}
          <div className="glass admin-table-wrap">
            <h2>Order requests</h2>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Reference</th>
                    <th>Pack</th>
                    <th>Buyer</th>
                    <th>Status</th>
                    <th>Created</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan={5}>No order requests yet.</td>
                    </tr>
                  ) : null}
                  {orders.map((order) => (
                    <tr key={order.order_ref}>
                      <td>{order.order_ref}</td>
                      <td>
                        {order.pack_name}
                        {order.county ? ` · ${order.county}` : ""}
                      </td>
                      <td>
                        {order.name}
                        <small>{order.email}</small>
                      </td>
                      <td>
                        <select
                          value={order.status}
                          onChange={(event) =>
                            void updateStatus(order.order_ref, event.target.value as OrderStatus)
                          }
                        >
                          {ORDER_STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>{new Date(order.created_at).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="glass admin-table-wrap">
            <h2>Contact submissions</h2>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Company</th>
                    <th>Message</th>
                    <th>Created</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.length === 0 ? (
                    <tr>
                      <td colSpan={5}>No contact submissions yet.</td>
                    </tr>
                  ) : null}
                  {contacts.map((contact) => (
                    <tr key={contact.id}>
                      <td>{contact.name}</td>
                      <td>{contact.email}</td>
                      <td>{contact.company || "—"}</td>
                      <td>{contact.message}</td>
                      <td>{new Date(contact.created_at).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
