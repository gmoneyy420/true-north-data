"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";

const INFO_ENDPOINT = "https://formsubmit.co/ajax/sales@truenorthdata.pro";

type Msg = { from: "bot" | "user"; text: string };
type Status = "idle" | "sending" | "sent" | "error";

const GREETING =
  "Hi! I'm the True North AI Assistant. Ask me about the 100% free exterior construction bidding and estimator tool, aerial roof imaging, 3 free lookups per day (customer name & address only — no phone number or email; sign-in required), or our Pro Edition monthly plan across all 50 US states.";

const CHIPS = [
  "Is the estimator free?",
  "How does aerial roof imaging work?",
  "Can I try 3 free lookups per day (customer name & address only — no phone number or email; sign-in required)?",
  "What's included in pricing?",
  "How fast is delivery?",
  "Which areas do you cover?",
  "How does Storm-Chaser work?",
  "Are exclusive quote requests available?",
  "Ask our team directly",
];

const ANSWERS = {
  estimator:
    "The exterior construction bidding and estimator tool in Contractor Intelligence's Estimates tab is 100% free for everyone. The website Estimate Calculator covers roof replacement, storm hail/wind restoration, siding replacement, gutters and downspouts, and full exterior packages. Price construction bids, calculate totals, export, and print estimates with no subscription, credit card, or API key required. Open Contractor Intelligence at https://app.truenorthdata.pro.",
  aerial:
    "Aerial Roof Imaging & Satellite Roofline Measurement is included in Pro Edition. In Contractor Intelligence's Estimates tab, look up a property by address or GPS coordinates, view the overhead satellite image, and trace the roofline to measure roof geometry and square footage. These measurements and the roof pitch speed up bid prep and contribute to the 0–100 opportunity score.",
  previews:
    "Sign in to Contractor Intelligence at https://app.truenorthdata.pro to use 3 free lookups per day (customer name & address only — no phone number or email; sign-in required) in an area of your choice, with no API key needed. For ongoing property trigger leads and CSV exports, upgrade to Pro Edition at $9.99/mo. It unlocks everything across All 50 States — full property trigger feeds, weekly CSVs, bid tools, and AI/MCP connector access. Supported by paid ads.",
  exclusive:
    "Exclusive 1-to-1 homeowner quote requests are coming soon and are early access only. They are not sold on the homepage right now. Join the county waitlist on the contact form and we will follow up when quote requests are ready in your area.",
  pricing:
    "There is one monthly subscription: Pro Edition at $9.99/mo. It unlocks everything across All 50 States — full property trigger feeds, weekly CSVs, bid tools, and AI/MCP connector access. Supported by paid ads. Includes Aerial Roof Imaging & Satellite Roofline Measurement. The exterior construction bidding and estimator tool is 100% free for everyone, and you can try 3 free lookups per day (customer name & address only — no phone number or email; sign-in required) before subscribing. Data is refreshed every Monday.",
  coverage:
    "We cover all 50 US states: 33,642 US ZIP codes and 3,125 counties, alongside city parcel datasets. At checkout you enter the exact county, city, region, or state you want, and the file is filtered to that area. Current signals include 43,126 residential permits (42,196 Minneapolis MN + 930 Eau Claire County WI), 529 recent homebuyer sales in Eau Claire & Chippewa Counties WI, and Storm-Chaser tracking of 4,214 hail and wind events across 256 WI, MN & IA counties. Weekly feeds also carry stacked triggers including aging roofs, GPS & aerial roof imaging that detects bad, damaged, worn, or aging roofs pinned to exact GPS property coordinates, aging HVAC and water heaters, code violations, and long-tenure owners.",
  delivery:
    "Weekly feeds are delivered automatically every Monday morning. Checkout is through Stripe, and the target county, city, or state entered at checkout is the area the CSV is filtered to.",
  formats:
    "Weekly feeds are delivered as clean, ready-to-import CSV files, with Parquet available for the data exports. Each file is filtered to the county, city, or state entered at checkout.",
  storm:
    "Storm-Chaser matches NOAA hail and wind events to homeowners across Wisconsin, Minnesota, and Iowa: 4,214 storm events across 256 counties. Those hail and wind-hit homeowners are included in the weekly feeds, filtered to the area you choose at checkout.",
  cancel:
    "No refunds — all sales are final. All completed purchases and subscription charges, including Pro Edition ($9.99/mo) and one-time Skip-Trace Credit Packs, are final and non-refundable. No full, partial, or prorated refunds are issued, including for unused time or unused credits. You can cancel Pro Edition anytime before the next billing cycle to stop future renewals.",
  homeowner:
    "Exclusive 1-to-1 homeowner quote requests are waitlist and early access. Contractors can join the county waitlist from the contact form on this page. Homeowners who want a free quote use the separate True North Local Quote Match page.",
  contact:
    "You can reach our team at sales@truenorthdata.pro. Drop your info below and we'll reply by email.",
  fallback:
    "I'm not sure about that one yet. I can help with the free exterior construction estimator, aerial roof imaging, 3 free lookups per day (customer name & address only — no phone number or email; sign-in required), the $9.99/mo Pro Edition monthly plan, Monday delivery, area filtering, coverage, Storm-Chaser, or the quote-request waitlist — or leave your details below and our team will reply by email.",
};

function answer(raw: string): { text: string; contact?: boolean } {
  const q = raw.toLowerCase();
  if (/free.{0,20}look ?ups?/.test(q) && !/skip/.test(q)) return { text: ANSWERS.previews };
  if (/team|human|person|contact|call me|talk to|email|custom/.test(q)) return { text: ANSWERS.contact, contact: true };
  if (/waitlist|early access|exclusiv|quote request|quote lead|lead pack/.test(q)) return { text: ANSWERS.exclusive };
  if (/preview|try|trial|test the app|unmasked|before (i )?(buy|buying|subscrib)|free daily|free.{0,20}lookups?/.test(q)) return { text: ANSWERS.previews };
  if (/aerial|satellite|roofline|roof line|pitch|opportunity score|square footage|measure/.test(q)) return { text: ANSWERS.aerial };
  if (/estimat|\bbids?\b|bidding|calculator|\btrades?\b|(?:8|11|12).trade|project type|exterior|print/.test(q)) return { text: ANSWERS.estimator };
  if (/free|api key|credit card|open (the )?app/.test(q) && !/\$|9\.99/.test(q))
    return { text: ANSWERS.estimator + " " + ANSWERS.previews };
  if (/price|pricing|cost|how much|\$|plan|pack|subscription cost|buy|snapshot/.test(q)) return { text: ANSWERS.pricing };
  if (/storm|hail|wind/.test(q)) return { text: ANSWERS.storm };
  if (/filter|checkout area|exact area/.test(q)) return { text: ANSWERS.delivery };
  if (/deliver|fast|when|monday|long|speed|receive|fulfill/.test(q)) return { text: ANSWERS.delivery };
  if (/cover|area|where|state|wisconsin|minnesota|iowa|county|counties|zip|signal|permit|records|homebuyer|mover/.test(q))
    return { text: ANSWERS.coverage };
  if (/csv|parquet|format|file|export/.test(q)) return { text: ANSWERS.formats };
  if (/cancel|refund|renew/.test(q)) return { text: ANSWERS.cancel };
  if (/homeowner|get quotes|my roof/.test(q)) return { text: ANSWERS.homeowner };
  return { text: ANSWERS.fallback, contact: true };
}

export function FloatingAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ from: "bot", text: GREETING }]);
  const [input, setInput] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const panelId = useId();
  const logRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, showForm, status]);

  function ask(text: string) {
    const result = answer(text);
    setMessages((m) => [...m, { from: "user", text }, { from: "bot", text: result.text }]);
    if (result.contact) setShowForm(true);
  }

  function onChip(chip: string) {
    if (chip === "Ask our team directly") {
      setMessages((m) => [...m, { from: "user", text: chip }, { from: "bot", text: ANSWERS.contact }]);
      setShowForm(true);
      return;
    }
    ask(chip);
  }

  function onSend(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput("");
    ask(text);
  }

  async function onContact(event: FormEvent<HTMLFormElement>) {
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
          _subject: "AI assistant info request from truenorthdata.pro",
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
    <div className={`tna${open ? " is-open" : ""}`}>
      {open ? (
        <div className="tna-panel" id={panelId} role="dialog" aria-label="True North AI Assistant">
          <div className="tna-head">
            <div>
              <p className="tna-title">
                True North AI Assistant <span className="tna-online">· Online</span>
              </p>
              <p className="tna-sub">Data feeds, pricing, coverage &amp; delivery</p>
            </div>
            <button
              type="button"
              className="tna-close"
              aria-label="Close AI assistant"
              onClick={() => {
                setOpen(false);
                toggleRef.current?.focus();
              }}
            >
              ×
            </button>
          </div>

          <div className="tna-log" ref={logRef} aria-live="polite">
            {messages.map((m, i) => (
              <p key={i} className={`tna-msg tna-msg-${m.from}`}>
                {m.text}
              </p>
            ))}
          </div>

          <div className="tna-chips">
            {CHIPS.map((chip) => (
              <button type="button" key={chip} className="tna-chip" onClick={() => onChip(chip)}>
                {chip}
              </button>
            ))}
          </div>

          {showForm ? (
            status === "sent" ? (
              <div className="tna-sent" role="status">
                <strong>Got it — thanks!</strong> Our team will reply by email shortly.
              </div>
            ) : (
              <form className="tna-form" onSubmit={onContact}>
                <p className="tna-form-title">Drop your info for our team</p>
                <div className="tna-form-row">
                  <input name="name" placeholder="Name" aria-label="Name" autoComplete="name" required maxLength={120} />
                  <input name="email" type="email" placeholder="Email" aria-label="Email" autoComplete="email" required maxLength={160} />
                </div>
                <div className="tna-form-row">
                  <input name="phone" type="tel" placeholder="Phone (optional)" aria-label="Phone (optional)" autoComplete="tel" maxLength={40} />
                  <input name="trade" placeholder="Trade / area" aria-label="Trade or area" maxLength={120} />
                </div>
                <textarea name="note" rows={2} placeholder="Your question (optional)" aria-label="Your question (optional)" maxLength={600} />
                <input className="tna-honey" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                {status === "error" ? (
                  <p className="tna-error" role="alert">
                    That didn&apos;t go through. Check your name and email, or email sales@truenorthdata.pro.
                  </p>
                ) : null}
                <button type="submit" className="tna-submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send to our team"}
                </button>
              </form>
            )
          ) : null}

          <form className="tna-input" onSubmit={onSend}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question…"
              aria-label="Ask the True North AI Assistant"
              maxLength={300}
            />
            <button type="submit" aria-label="Send question">
              Send
            </button>
          </form>
        </div>
      ) : null}
      <button
        ref={toggleRef}
        type="button"
        className="tna-toggle"
        aria-label={open ? "Close AI assistant" : "Ask AI Assistant"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="tna-dot" aria-hidden="true" />
        {open ? "Close" : "Ask AI"}
      </button>
    </div>
  );
}
