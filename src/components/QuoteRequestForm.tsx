"use client";

import { FormEvent, useState } from "react";
import { CONTACT_EMAIL } from "@/lib/packs";

const SERVICES = [
  "Roofing & Exteriors",
  "Siding / Windows",
  "HVAC",
  "Solar",
  "Flooring & Remodel",
  "Landscaping & Snow",
];

const TIMELINES = ["As soon as possible", "Within 1 month", "1–3 months", "Just researching"];

const CONSENT_TEXT =
  "I agree to be contacted by phone, text, or email by True North Data Services and matched local contractors regarding my quote request.";

type Status = "idle" | "sending" | "sent" | "fallback";

export function QuoteRequestForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [mailto, setMailto] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const payload = {
      name: get("name"),
      phone: get("phone"),
      email: get("email"),
      location: get("location"),
      service: get("service"),
      timeline: get("timeline"),
      notes: get("notes"),
      consent: data.get("consent") === "yes",
    };

    if (payload.name.length < 2) return setError("Please enter your full name.");
    if (payload.phone.replace(/\D/g, "").length < 10) return setError("Please enter a valid phone number.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) return setError("Please enter a valid email address.");
    if (!payload.location) return setError("Please enter your ZIP code or city.");
    if (!payload.service) return setError("Please choose the service you need.");
    if (!payload.consent) return setError("Please check the consent box so we can contact you about your quote.");
    if (get("_honey")) return; // spam trap

    setError("");
    setStatus("sending");

    const body = {
      _subject: `New homeowner quote request: ${payload.service} — ${payload.location}`,
      _template: "table",
      _captcha: "false",
      "Full name": payload.name,
      Phone: payload.phone,
      Email: payload.email,
      "ZIP / City": payload.location,
      "Service needed": payload.service,
      "Project timeline": payload.timeline,
      Notes: payload.notes,
      "TCPA consent": `Yes — ${CONSENT_TEXT}`,
      "Consent timestamp": new Date().toISOString(),
      "Page URL": window.location.href,
    };

    const mailBody = [
      `Full name: ${payload.name}`,
      `Phone: ${payload.phone}`,
      `Email: ${payload.email}`,
      `ZIP / City: ${payload.location}`,
      `Service needed: ${payload.service}`,
      `Project timeline: ${payload.timeline}`,
      `Notes: ${payload.notes}`,
      "",
      `Consent: ${CONSENT_TEXT}`,
    ].join("\n");
    setMailto(
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Quote request: ${payload.service} — ${payload.location}`)}&body=${encodeURIComponent(mailBody)}`,
    );

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(body),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
      if (res.ok && (json.success === true || json.success === "true")) {
        setStatus("sent");
        form.reset();
        return;
      }
      setStatus("fallback");
    } catch {
      setStatus("fallback");
    }
  }

  if (status === "sent") {
    return (
      <div className="glass quote-confirm" role="status">
        <p className="eyebrow">Request received</p>
        <h2>Thanks — your quote request is in.</h2>
        <p>
          We&apos;ll match you with a local pro for your project. Watch for a call, text, or email from
          True North Data Services or a matched local contractor.
        </p>
        <a className="btn btn-glass" href="/">
          Back to home
        </a>
      </div>
    );
  }

  return (
    <form className="contact-form quote-form glass" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <label>
          Full name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" inputMode="email" required />
        </label>
        <label>
          ZIP code or city
          <input name="location" autoComplete="postal-code" required />
        </label>
        <label>
          Service needed
          <select name="service" defaultValue="" required>
            <option value="" disabled>
              Choose a service
            </option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label>
          Project timeline
          <select name="timeline" defaultValue={TIMELINES[0]}>
            {TIMELINES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Brief notes about your project
        <textarea name="notes" rows={4} placeholder="Example: roof is about 20 years old, some missing shingles after a storm." />
      </label>
      <label className="consent-row">
        <input name="consent" type="checkbox" value="yes" required />
        <span>{CONSENT_TEXT} Consent is not a condition of purchase. Message and data rates may apply.</span>
      </label>
      <input className="honey" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      {status === "fallback" ? (
        <div className="form-fallback" role="alert">
          <p>
            We couldn&apos;t send your request automatically. Please email it to{" "}
            <a href={mailto || `mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we&apos;ll match you with a local pro.
          </p>
          <a className="btn btn-glass" href={mailto || `mailto:${CONTACT_EMAIL}`}>
            Email my quote request
          </a>
        </div>
      ) : null}
      <button className="btn btn-gold" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Get My Free Quotes"}
      </button>
      <p className="storefront-note">
        Free for homeowners. See our <a href="/privacy">Privacy Policy</a>.
      </p>
    </form>
  );
}
