"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";

const INFO_ENDPOINT = "https://formsubmit.co/ajax/sales@truenorthdata.pro";

const TRADES = [
  "Roofing",
  "Exteriors (siding, windows, gutters)",
  "HVAC",
  "Solar",
  "Remodel",
  "Storm-tracked homeowner lists",
  "Permit / new-mover trigger lists",
  "Something else",
];

type Status = "idle" | "sending" | "sent" | "error";

export function FloatingInfoBox() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("_honey") ?? "").trim()) return;
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    if (!name || !email) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(INFO_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "More info request from truenorthdata.pro",
          _template: "table",
          Name: name,
          Email: email,
          Phone: String(data.get("phone") ?? "").trim() || "Not provided",
          "Trade / interest": String(data.get("trade") ?? "").trim(),
          Note: String(data.get("note") ?? "").trim(),
          "Page URL": window.location.href,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (res.ok && (json.success === true || json.success === "true")) {
        setStatus("sent");
        form.reset();
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className={`fib${open ? " is-open" : ""}`}>
      {open ? (
        <div className="fib-panel" id={panelId} ref={panelRef} role="dialog" aria-label="Ask about leads">
          <div className="fib-head">
            <div>
              <p className="fib-kicker">True North Data Services</p>
              <h2 className="fib-title">Ask about leads</h2>
            </div>
            <button
              type="button"
              className="fib-close"
              aria-label="Close more info form"
              onClick={() => {
                setOpen(false);
                toggleRef.current?.focus();
              }}
            >
              ×
            </button>
          </div>
          {status === "sent" ? (
            <div className="fib-success" role="status">
              <p className="fib-success-title">Got it — thanks!</p>
              <p>Your request is in. We&apos;ll reply by email with the details for your area and trade.</p>
              <button type="button" className="fib-submit" onClick={() => setStatus("idle")}>
                Send another
              </button>
            </div>
          ) : (
            <form className="fib-form" onSubmit={onSubmit}>
              <p className="fib-intro">Tell us your trade and area. We&apos;ll send pricing and coverage details.</p>
              <label>
                Name
                <input name="name" autoComplete="name" required maxLength={120} />
              </label>
              <label>
                Email
                <input name="email" type="email" autoComplete="email" inputMode="email" required maxLength={160} />
              </label>
              <label>
                Phone <span className="fib-optional">(optional)</span>
                <input name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={40} />
              </label>
              <label>
                Trade / what you&apos;re looking for
                <select name="trade" defaultValue="Roofing">
                  {TRADES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Note <span className="fib-optional">(optional)</span>
                <textarea name="note" rows={2} maxLength={600} placeholder="County or ZIP, volume, questions…" />
              </label>
              <input className="fib-honey" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              {status === "error" ? (
                <p className="fib-error" role="alert">
                  That didn&apos;t go through. Check your name and email and try again, or email sales@truenorthdata.pro.
                </p>
              ) : null}
              <button type="submit" className="fib-submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send request"}
              </button>
            </form>
          )}
        </div>
      ) : null}
      <button
        ref={toggleRef}
        type="button"
        className="fib-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="fib-dot" aria-hidden="true" />
        {open ? "Close" : (<><span className="fib-label-full">Need More Info?</span><span className="fib-label-short">More Info</span></>)}
      </button>
    </div>
  );
}
