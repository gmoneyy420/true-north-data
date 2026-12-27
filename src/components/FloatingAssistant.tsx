"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";

const INFO_ENDPOINT = "https://formsubmit.co/ajax/sales@truenorthdata.pro";

type Msg = { from: "bot" | "user"; text: string };
type Status = "idle" | "sending" | "sent" | "error";

const GREETING =
  "Hi! I'm the True North AI Assistant. Ask me anything about how True North Data Services operates — exclusive leads, pricing, Storm-Chaser hail & wind tracking, coverage across WI, MN & IA, file formats, checkout, or delivery.";

const CHIPS = [
  "How do exclusive leads work?",
  "What's included in pricing?",
  "Which areas do you cover?",
  "How fast is delivery?",
  "How does Storm-Chaser work?",
  "Ask our team directly",
];

const ANSWERS = {
  exclusive:
    "Every quote lead is a 100% exclusive, opt-in homeowner quote request: the homeowner filled out our quote form and agreed to be contacted. Each lead goes to one contractor only — never shared or resold. The Pro Lead Pack adds priority routing and a territory lock, so your chosen ZIPs or counties are reserved for your trade while your pack is active.",
  pricing:
    "Exclusive opt-in quote leads: Starter Lead Pack $199 for 5 leads ($39.80/lead), Pro Lead Pack $349 for 10 leads ($34.90/lead, Best Value), and Weekly Auto-Replenish $179/mo for 5 exclusive leads per month. Weekly intent trigger lists: Single Metro Weekly $29/mo, Upper Midwest Weekly Feed (WI + MN + IA) $69/mo, and the 30-Day Snapshot $49 one-time. Commercial add-on: 333,598 Upper Midwest commercial parcels across WI, MN & IA.",
  coverage:
    "We cover Wisconsin, Minnesota, and Iowa. Current verified signals include 43,126 residential permits (42,196 Minneapolis MN + 930 Eau Claire County WI), 529 recent homebuyer sales in Eau Claire & Chippewa Counties WI, and 64,201 residential homeowner records for Eau Claire & Chippewa Counties WI. Storm-Chaser tracking covers 4,214 hail and wind events across 256 WI, MN & IA counties, including 47,048 storm-hit homeowners within 3 miles in Eau Claire & Chippewa Counties, WI.",
  delivery:
    "Checkout is instant and secure through Stripe. Quote leads are routed directly to you by email/CSV as opted-in homeowners submit requests in your chosen ZIPs or counties, so timing depends on incoming requests. Intent trigger lists are delivered as ready-to-import CSV & Parquet exports; weekly feeds refresh weekly, and the 30-day snapshot is a one-time export.",
  formats:
    "Intent lists and snapshots come as clean, ready-to-import CSV & Parquet exports. Exclusive quote leads are delivered by email/CSV with the homeowner's consented name, phone, email, address or ZIP, project scope, and timeline.",
  storm:
    "Storm-Chaser tracks hail and wind corridors across Wisconsin, Minnesota, and Iowa: 4,214 verified storm events across 256 counties. Homeowners within a 3-mile radius of those tracks are flagged, including 47,048 storm-hit homeowners in Eau Claire & Chippewa Counties, WI, so roofing, siding, window, and exterior contractors can reach storm-affected homeowners. Tap \"Ask our team directly\" to ask about your area.",
  cancel:
    "Weekly Auto-Replenish ($179/mo) and the weekly intent feeds ($29/mo and $69/mo) are subscriptions you can cancel anytime. The Starter and Pro lead packs and the 30-Day Snapshot are one-time purchases.",
  homeowner:
    "Homeowners can request free quotes at truenorthdata.pro/get-quotes. The form asks for consent to be contacted, and each request is matched to one local contractor.",
  contact:
    "You can reach our team at sales@truenorthdata.pro. Drop your info below and we'll reply by email.",
  fallback:
    "I'm not sure about that one yet. I can help with exclusive leads, pricing, coverage, delivery, formats, or subscriptions — or leave your details below and our team will reply by email.",
};

function answer(raw: string): { text: string; contact?: boolean } {
  const q = raw.toLowerCase();
  if (/team|human|person|contact|call me|talk to|email|custom|quote me/.test(q)) return { text: ANSWERS.contact, contact: true };
  if (/price|pricing|cost|how much|\$|plan|pack|subscription cost|buy/.test(q)) return { text: ANSWERS.pricing };
  if (/storm|hail|wind/.test(q)) return { text: ANSWERS.storm };
  if (/exclusiv|shar|resold|operat|how do|how does|work|territory|lock/.test(q)) return { text: ANSWERS.exclusive };
  if (/cover|area|where|state|wisconsin|minnesota|iowa|county|counties|zip|signal|permit|records|homebuyer/.test(q))
    return { text: ANSWERS.coverage };
  if (/csv|parquet|format|file|export/.test(q)) return { text: ANSWERS.formats };
  if (/deliver|fast|when|long|speed|receive|fulfill/.test(q)) return { text: ANSWERS.delivery };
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
              <p className="tna-sub">Leads, pricing, coverage &amp; delivery</p>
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
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="tna-dot" aria-hidden="true" />
        {open ? "Close" : "Ask AI Assistant"}
      </button>
    </div>
  );
}
