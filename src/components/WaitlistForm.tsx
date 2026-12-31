"use client";

import { FormEvent, useState } from "react";

const ENDPOINT = "https://formsubmit.co/ajax/sales@truenorthdata.pro";

type Status = "idle" | "sending" | "sent" | "error";

export function WaitlistForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("_honey") ?? "").trim()) return;
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const county = String(data.get("county") ?? "").trim();
    const trade = String(data.get("trade") ?? "").trim();
    const note = String(data.get("note") ?? "").trim();

    if (name.length < 2) {
      setStatus("error");
      setError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }
    if (!county) {
      setStatus("error");
      setError("Please enter the county, city, or state you want.");
      return;
    }

    setError("");
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "County waitlist / early access — True North Contractor Intelligence",
          _template: "table",
          _captcha: "false",
          Name: name,
          Email: email,
          "County, city, or state": county,
          Trade: trade || "Not provided",
          Note: note || "Join the county waitlist for exclusive 1-to-1 homeowner quote requests.",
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
      setError("That did not go through. Please email sales@truenorthdata.pro.");
    } catch {
      setStatus("error");
      setError("That did not go through. Please email sales@truenorthdata.pro.");
    }
  }

  if (status === "sent") {
    return (
      <div className="waitlist-sent" role="status">
        <strong>You are on the county waitlist.</strong>
        <p>We will email you when exclusive 1-to-1 homeowner quote requests are ready in your area.</p>
      </div>
    );
  }

  return (
    <form className="contact-form waitlist-form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required maxLength={120} />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required maxLength={254} />
        </label>
      </div>
      <div className="form-grid">
        <label>
          <span>County, city, or state</span>
          <input name="county" type="text" required maxLength={160} placeholder="Eau Claire County, WI" />
        </label>
        <label>
          <span>Trade (optional)</span>
          <input name="trade" type="text" maxLength={120} placeholder="Roofing" />
        </label>
      </div>
      <label>
        <span>Note (optional)</span>
        <textarea name="note" rows={3} maxLength={1000} placeholder="Join the county waitlist for exclusive 1-to-1 homeowner quote requests." />
      </label>
      <input className="honey" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="btn btn-gold" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Join the County Waitlist"}
      </button>
    </form>
  );
}
