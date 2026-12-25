"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { buildInquiry, copyText, openMailDraft, type InquiryDraft } from "@/lib/inquiryMailto";
import {
  BROKER_DELIVERIES,
  BROKER_FORMATS,
  BROKER_LICENSE_LABELS,
  BROKER_LICENSE_TYPES,
  CATALOG_OFFERS,
  CONTACT_EMAIL,
  METRO_OPTION,
  type PackId,
} from "@/lib/packs";

type OrderModalProps = {
  packId: PackId | null;
  counties: string[];
  initialCounty?: string;
  onClose: () => void;
};

type Status = "idle" | "success" | "error";

export function OrderModal({ packId, counties, initialCounty = "", onClose }: OrderModalProps) {
  const pack = CATALOG_OFFERS.find((item) => item.id === packId) ?? null;
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [orderRef, setOrderRef] = useState("");
  const [draft, setDraft] = useState<InquiryDraft | null>(null);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!pack) return;
    setStatus("idle");
    setMessage("");
    setOrderRef("");
    setDraft(null);
    setCopied(false);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("select, input, button")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [pack, onClose]);

  if (!pack || !mounted) return null;
  const selectedPack = pack;
  const isCustom = selectedPack.id === "custom-enrichment";
  const isBroker = selectedPack.id === "broker-oem";

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const notes = String(data.get("notes") ?? "").trim();
    const county = String(data.get("county") ?? "").trim();
    const industryGeography = String(data.get("industryGeography") ?? "").trim();
    const desiredFields = String(data.get("desiredFields") ?? "").trim();
    const deliveryCadence = String(data.get("deliveryCadence") ?? "").trim();
    const brokerLicenseType = String(data.get("brokerLicenseType") ?? "").trim();
    const brokerFormat = String(data.get("brokerFormat") ?? "").trim();
    const brokerDelivery = String(data.get("brokerDelivery") ?? "").trim();

    if (selectedPack.id === "single-county" && !county) {
      setStatus("error");
      setMessage("Please choose a Wisconsin county or the Eau Claire–Chippewa metro.");
      return;
    }
    if (isCustom && industryGeography.length < 3) {
      setStatus("error");
      setMessage("Please describe the target industry or geography.");
      return;
    }
    if (isCustom && desiredFields.length < 3) {
      setStatus("error");
      setMessage("Please describe the fields or sources you need.");
      return;
    }
    if (isCustom && deliveryCadence !== "one-time" && deliveryCadence !== "recurring") {
      setStatus("error");
      setMessage("Please choose one-time or recurring delivery.");
      return;
    }
    if (isBroker && !BROKER_LICENSE_TYPES.includes(brokerLicenseType as (typeof BROKER_LICENSE_TYPES)[number])) {
      setStatus("error");
      setMessage("Please choose a license type.");
      return;
    }
    if (isBroker && !BROKER_FORMATS.includes(brokerFormat as (typeof BROKER_FORMATS)[number])) {
      setStatus("error");
      setMessage("Please choose CSV, Parquet, or JSONL.");
      return;
    }
    if (isBroker && !BROKER_DELIVERIES.includes(brokerDelivery as (typeof BROKER_DELIVERIES)[number])) {
      setStatus("error");
      setMessage("Please choose HTTPS, S3, or SFTP delivery.");
      return;
    }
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

    const subject = isCustom
      ? "Custom data quote request"
      : isBroker
        ? "Broker / OEM license request"
        : `Invoice / custom quote request: ${selectedPack.name}`;
    const next = buildInquiry(subject, [
      `Request: ${selectedPack.name}`,
      `Price: ${selectedPack.price} ${selectedPack.cadence}`.trim(),
      county ? `County or metro: ${county}` : null,
      industryGeography ? `Target industry or geography: ${industryGeography}` : null,
      desiredFields ? `Desired fields or sources: ${desiredFields}` : null,
      deliveryCadence ? `Delivery cadence: ${deliveryCadence}` : null,
      brokerLicenseType
        ? `License type: ${BROKER_LICENSE_LABELS[brokerLicenseType as keyof typeof BROKER_LICENSE_LABELS] ?? brokerLicenseType}`
        : null,
      brokerFormat ? `Preferred format: ${brokerFormat}` : null,
      brokerDelivery ? `Delivery: ${brokerDelivery}` : null,
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      notes ? `Notes: ${notes}` : null,
    ]);
    const ref = `TN-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    setDraft(next);
    setCopied(false);
    setOrderRef(ref);
    setStatus("success");
    setMessage(
      `Your email app should open with this request addressed to ${CONTACT_EMAIL}. If it does not open, copy the inquiry details and send them to ${CONTACT_EMAIL}. This site does not store the request until that email is sent.`,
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

  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="order-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={dialogRef}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-head">
          <div>
            <p className="eyebrow">
              {isCustom ? "Custom quote" : isBroker ? "Broker / OEM license" : "Request access"}
            </p>
            <h2 id={titleId}>{pack.name}</h2>
            <p className="modal-price">
              {pack.price} <span>{pack.cadence}</span>
            </p>
          </div>
          <button className="modal-close" type="button" onClick={onClose} aria-label="Close order form">
            Close
          </button>
        </div>

        {status === "success" ? (
          <div className="order-success">
            <p className="panel-kicker">Inquiry reference</p>
            <p className="order-ref">{orderRef}</p>
            <p>{message}</p>
            <ol>
              <li>Send the prepared email so we receive this request.</li>
              <li>
                After we receive it, we will reply by email with{" "}
                {isCustom
                  ? "a custom quote and delivery plan"
                  : isBroker
                    ? "license terms and a sample schema"
                    : "access and delivery details for this pack"}
                .
              </li>
              <li>
                Questions? Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </li>
            </ol>
            {draft ? (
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
                  <textarea readOnly rows={8} value={draft.text} />
                </label>
              </div>
            ) : null}
            <button className="btn btn-gold" type="button" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={onSubmit} noValidate>
            <p className="modal-copy">{pack.summary}</p>
            {pack.id === "single-county" ? (
              <>
                <label>
                  <span>Wisconsin county or metro</span>
                  <select
                    key={`${pack.id}-${initialCounty}`}
                    name="county"
                    required
                    defaultValue={
                      initialCounty === METRO_OPTION || counties.includes(initialCounty) ? initialCounty : ""
                    }
                  >
                    <option value="" disabled>
                      Select a county or metro
                    </option>
                    <option value={METRO_OPTION}>{METRO_OPTION}</option>
                    {counties.map((county) => (
                      <option key={county} value={county}>
                        {county}
                      </option>
                    ))}
                  </select>
                </label>
              </>
            ) : null}
            {isBroker ? (
              <>
                <label>
                  <span>License type</span>
                  <select name="brokerLicenseType" required defaultValue="">
                    <option value="" disabled>
                      Select a license type
                    </option>
                    {BROKER_LICENSE_TYPES.map((value) => (
                      <option key={value} value={value}>
                        {BROKER_LICENSE_LABELS[value]}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>Preferred format</span>
                  <select name="brokerFormat" required defaultValue="">
                    <option value="" disabled>
                      Select CSV, Parquet, or JSONL
                    </option>
                    {BROKER_FORMATS.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>Delivery</span>
                  <select name="brokerDelivery" required defaultValue="">
                    <option value="" disabled>
                      Select HTTPS, S3, or SFTP
                    </option>
                    {BROKER_DELIVERIES.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </label>
              </>
            ) : null}
            {isCustom ? (
              <>
                <label>
                  <span>Target industry or geography</span>
                  <input
                    name="industryGeography"
                    type="text"
                    required
                    maxLength={240}
                    placeholder="Example: Midwest HVAC contractors, or Dane County commercial owners"
                  />
                </label>
                <label>
                  <span>Desired fields or sources</span>
                  <textarea
                    name="desiredFields"
                    required
                    maxLength={2000}
                    rows={4}
                    placeholder="Owner name, mailing address, permit history, license status, or other sources"
                  />
                </label>
                <label>
                  <span>Delivery cadence</span>
                  <select name="deliveryCadence" required defaultValue="">
                    <option value="" disabled>
                      Select one-time or recurring
                    </option>
                    <option value="one-time">One-time delivery</option>
                    <option value="recurring">Recurring delivery</option>
                  </select>
                </label>
              </>
            ) : null}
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
              <span>
                {isCustom || isBroker ? "Additional notes (optional)" : "Custom filter notes (optional)"}
              </span>
              <textarea
                name="notes"
                maxLength={2000}
                rows={4}
                placeholder={
                  isCustom
                    ? "Timeline, file format, or enrichment rules"
                    : isBroker
                      ? "Volume, redistribution scope, or schema questions"
                      : "Property class, date range, absentee owners, or other filters"
                }
              />
            </label>
            <label className="hp" aria-hidden="true">
              <span>Website</span>
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </label>
            <button className="btn btn-gold" type="submit" >
              {isCustom
                  ? "Request Custom Quote"
                  : isBroker
                    ? "Request Broker / OEM License"
                    : "Submit Request"}
            </button>
            {message ? (
              <p className={`form-status${status === "error" ? " is-error" : ""}`} role="status">
                {message}
              </p>
            ) : null}
            <p className="modal-legal">
              By submitting, you agree to the <a href="/terms">Terms of Service</a>,{" "}
              <a href="/privacy">Privacy Policy</a>, and <a href="/refunds">Refund Policy</a>.
            </p>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
