"use client";

import { FormEvent, useState } from "react";
import { CONTACT_EMAIL } from "@/lib/packs";
import { buildInquiry, copyText, openMailDraft, type InquiryDraft } from "@/lib/inquiryMailto";

type Status = "idle" | "ready" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [draft, setDraft] = useState<InquiryDraft | null>(null);
  const [copied, setCopied] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const messageText = String(data.get("message") ?? "").trim();

    if (name.length < 2) {
      setStatus("error");
      setMessage("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    if (messageText.length < 10) {
      setStatus("error");
      setMessage("Please include a short message about the data you need.");
      return;
    }

    const next = buildInquiry("True North Contractor Intelligence inquiry", [
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      "",
      messageText,
    ]);
    setDraft(next);
    setCopied(false);
    setStatus("ready");
    setMessage(
      `Your email app should open with this inquiry addressed to ${CONTACT_EMAIL}. If it does not open, copy the inquiry details and send them to ${CONTACT_EMAIL}.`,
    );
    openMailDraft(next.mailto);
  }

  async function onCopy() {
    if (!draft) return;
    const ok = await copyText(draft.text);
    setCopied(ok);
    if (!ok) {
      setMessage(`Copy did not work in this browser. Select the inquiry text below and copy it, then email ${CONTACT_EMAIL}.`);
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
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
      <label>
        <span>Company</span>
        <input name="company" type="text" autoComplete="organization" maxLength={160} />
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" required minLength={10} maxLength={4000} rows={6} />
      </label>
      <label className="hp" aria-hidden="true">
        <span>Website</span>
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <button className="btn btn-gold" type="submit">
        Send Request
      </button>
      {message ? (
        <p className={`form-status${status === "error" ? " is-error" : ""}`} role="status">
          {message}
        </p>
      ) : null}
      {draft && status === "ready" ? (
        <div className="inquiry-fallback">
          <p>
            <a className="btn btn-glass" href={draft.mailto}>
              Open email draft
            </a>{" "}
            <button className="btn btn-glass" type="button" onClick={onCopy}>
              {copied ? "Inquiry details copied" : "Copy Inquiry Details"}
            </button>
          </p>
          <label>
            <span>Inquiry details</span>
            <textarea readOnly rows={7} value={draft.text} />
          </label>
        </div>
      ) : null}
    </form>
  );
}
