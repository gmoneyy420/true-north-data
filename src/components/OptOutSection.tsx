"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

const ENDPOINT = "https://app.truenorthdata.pro/api/opt-out";

const STATES = [
  ["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"],
  ["CA", "California"], ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"],
  ["FL", "Florida"], ["GA", "Georgia"], ["HI", "Hawaii"], ["ID", "Idaho"],
  ["IL", "Illinois"], ["IN", "Indiana"], ["IA", "Iowa"], ["KS", "Kansas"],
  ["KY", "Kentucky"], ["LA", "Louisiana"], ["ME", "Maine"], ["MD", "Maryland"],
  ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"], ["MS", "Mississippi"],
  ["MO", "Missouri"], ["MT", "Montana"], ["NE", "Nebraska"], ["NV", "Nevada"],
  ["NH", "New Hampshire"], ["NJ", "New Jersey"], ["NM", "New Mexico"], ["NY", "New York"],
  ["NC", "North Carolina"], ["ND", "North Dakota"], ["OH", "Ohio"], ["OK", "Oklahoma"],
  ["OR", "Oregon"], ["PA", "Pennsylvania"], ["RI", "Rhode Island"], ["SC", "South Carolina"],
  ["SD", "South Dakota"], ["TN", "Tennessee"], ["TX", "Texas"], ["UT", "Utah"],
  ["VT", "Vermont"], ["VA", "Virginia"], ["WA", "Washington"], ["WV", "West Virginia"],
  ["WI", "Wisconsin"], ["WY", "Wyoming"],
];

type Fields = {
  fullName: string;
  propertyAddress: string;
  city: string;
  state: string;
  zip: string;
  email: string;
  note: string;
};

const EMPTY: Fields = {
  fullName: "",
  propertyAddress: "",
  city: "",
  state: "",
  zip: "",
  email: "",
  note: "",
};

type Json = Record<string, unknown>;

function isObject(value: unknown): value is Json {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function referenceFrom(data: unknown, depth = 0): string {
  if (!isObject(data) || depth > 2) return "";
  const keys = [
    "referenceId", "reference_id", "confirmationReferenceId", "confirmation_reference_id",
    "confirmationId", "confirmation_id", "confirmationReference", "confirmation_reference",
    "confirmationCode", "confirmation_code", "reference", "requestId", "request_id",
    "trackingId", "tracking_id", "optOutId", "opt_out_id", "id",
  ];
  for (const key of keys) {
    const value = data[key];
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number" && Number.isFinite(value)) return String(value);
  }
  for (const key of ["data", "result", "request", "optOut"]) {
    const nested = referenceFrom(data[key], depth + 1);
    if (nested) return nested;
  }
  return "";
}

function removalMailto(fields: Fields): string {
  const state = STATES.find(([code]) => code === fields.state)?.[1] ?? fields.state;
  const body = [
    "Hello,",
    "",
    "I would like to permanently remove my personal information from True North Contractor Intelligence (both the website and app) at no cost ($0).",
    "",
    `Full Name: ${fields.fullName.trim()}`,
    `Property Address: ${fields.propertyAddress.trim()}`,
    `City: ${fields.city.trim()}`,
    `State: ${state}`,
    `ZIP: ${fields.zip.trim()}`,
    `Confirmation Email: ${fields.email.trim()}`,
    `Optional Note: ${fields.note.trim() || "None"}`,
  ].join("\n");
  const subject = "Free Personal Information Removal Request — True North Contractor Intelligence";
  return `mailto:sales@truenorthdata.pro?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function OptOutSection() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const sending = useRef(false);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const { note, ...requiredFields } = Object.fromEntries(
      Object.entries(fields).map(([key, value]) => [key, value.trim()]),
    ) as Fields;
    const payload = { ...requiredFields, notes: note };

    if (!payload.fullName || !payload.propertyAddress || !payload.city || !payload.state || !payload.zip || !payload.email) {
      setError("Please complete all required fields. The note is optional.");
      return;
    }
    if (!/^\d{5}(?:-\d{4})?$/.test(payload.zip)) {
      setError("Please enter a valid ZIP code, such as 54701 or 54701-1234.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setError("Please enter a valid confirmation email address.");
      return;
    }

    sending.current = true;
    setError("");
    setStatus("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        mode: "cors",
        credentials: "omit",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...payload, source: "website" }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Removal request failed");
      const data: unknown = await response.json();
      if (isObject(data) && (data.ok === false || data.success === false)) {
        throw new Error("Removal request failed");
      }
      const id = referenceFrom(data);
      if (!id) throw new Error("Missing confirmation reference");
      setReference(id);
      setFields(EMPTY);
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
    }
  }

  function field(
    key: keyof Fields,
    label: string,
    autoComplete: string,
    maxLength: number,
    wide = false,
  ) {
    return (
      <label className={wide ? "opt-out-wide" : undefined} htmlFor={`opt-out-${key}`}>
        <span>{label}</span>
        <input
          id={`opt-out-${key}`}
          name={key}
          type={key === "email" ? "email" : "text"}
          inputMode={key === "zip" ? "numeric" : undefined}
          autoComplete={autoComplete}
          required
          maxLength={maxLength}
          value={fields[key]}
          onChange={(event) => update(key, event.target.value)}
        />
      </label>
    );
  }

  return (
    <section id="opt-out" aria-labelledby="opt-out-title">
      <div className="opt-out-inner">
        <div className="opt-out-copy">
          <p className="opt-out-eyebrow">Your privacy · Always free</p>
          <h2 id="opt-out-title">Opt Out — Remove Your Personal Information (Free)</h2>
          <p>
            Anyone may request permanent removal of their personal information from{" "}
            <strong>True North Contractor Intelligence</strong>, including both the website and the app,{" "}
            <strong>at no cost ($0)</strong>. No account or sign-in is required.
          </p>
          <p>
            Once we receive your request, we will immediately suppress your information. We will complete
            full processing of the permanent removal within <strong>5–10 business days</strong>, honoring
            all state privacy and takedown laws.
          </p>
          <p className="opt-out-small">
            We use the details you provide here only to process your removal request, confirm it with you,
            and prevent your information from being added again.
          </p>
          <p className="opt-out-small">
            <a href="/privacy/">Read our Privacy Policy</a>
          </p>
        </div>

        {status === "sent" ? (
          <div className="opt-out-card opt-out-success" role="status" tabIndex={-1} ref={successRef}>
            <h3>Your free removal request has been received.</h3>
            <p>Confirmation reference ID</p>
            <p className="opt-out-reference">{reference}</p>
            <p>
              Your information is now suppressed. Full processing will be completed within 5–10 business
              days. Please keep this reference ID for your records.
            </p>
            <button
              type="button"
              className="opt-out-button opt-out-secondary"
              onClick={() => {
                setReference("");
                setStatus("idle");
              }}
            >
              Submit Another Removal Request
            </button>
          </div>
        ) : (
          <form
            className="opt-out-card opt-out-form"
            action={ENDPOINT}
            method="post"
            onSubmit={onSubmit}
            aria-describedby="opt-out-required"
            aria-busy={status === "sending"}
          >
            <p id="opt-out-required" className="opt-out-small">All fields are required except the optional note.</p>
            <fieldset disabled={status === "sending"}>
              <legend className="sr-only">Personal information removal request</legend>
              <div className="opt-out-grid">
                {field("fullName", "Full Name", "name", 120, true)}
                {field("propertyAddress", "Property Address", "street-address", 200, true)}
                {field("city", "City", "address-level2", 100)}
                <div className="opt-out-location">
                  <label htmlFor="opt-out-state">
                    <span>State</span>
                    <select
                      id="opt-out-state"
                      name="state"
                      autoComplete="address-level1"
                      required
                      value={fields.state}
                      onChange={(event) => update("state", event.target.value)}
                    >
                      <option value="">Select a state</option>
                      {STATES.map(([code, name]) => (
                        <option key={code} value={code}>{name}</option>
                      ))}
                    </select>
                  </label>
                  {field("zip", "ZIP", "postal-code", 10)}
                </div>
                {field("email", "Confirmation Email", "email", 254, true)}
                <label className="opt-out-wide" htmlFor="opt-out-note">
                  <span>Optional Note</span>
                  <textarea
                    id="opt-out-note"
                    name="notes"
                    rows={3}
                    maxLength={1000}
                    value={fields.note}
                    onChange={(event) => update("note", event.target.value)}
                  />
                </label>
              </div>
              {error ? <p className="opt-out-error" role="alert">{error}</p> : null}
              <button className="opt-out-button" type="submit">
                {status === "sending" ? "Submitting…" : "Submit Free Removal Request"}
              </button>
            </fieldset>
            {status === "error" ? (
              <div className="opt-out-fallback" role="alert">
                <p>
                  We couldn&apos;t confirm your removal request. Your details are still here. Please try
                  again or send us a pre-filled email to request free removal.
                </p>
                <a className="opt-out-button opt-out-secondary" href={removalMailto(fields)}>
                  Email Free Removal Request
                </a>
                <p className="opt-out-small">This opens your email app. Send the email to complete your request.</p>
              </div>
            ) : null}
          </form>
        )}
      </div>
    </section>
  );
}
