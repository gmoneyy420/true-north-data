"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { copyText } from "@/lib/inquiryMailto";

type ProjectId = "roof" | "storm" | "siding" | "gutters" | "full";
type Tier = 0 | 1 | 2;
type PitchId = "low" | "standard" | "steep";
type StoriesId = "1" | "2" | "3";
type AddonId = "tearoff" | "underlayment" | "ventilation" | "permits";

const MIN_AREA = 600;
const MAX_AREA = 6000;

const roofMaterials = [
  "Standard / Architectural Shingles",
  "Upgraded / Impact-Resistant Class 4",
  "Premium / Standing Seam Metal",
];

const projects: Record<ProjectId, {
  label: string;
  roof: boolean;
  tiers: string[];
  materials: [number, number, number];
  labor: number;
  tearoff: number;
  underlayment: number;
  ventilation: number;
  underlaymentLabel: string;
  ventilationLabel: string;
  note: string;
}> = {
  roof: {
    label: "Roof Replacement",
    roof: true,
    tiers: roofMaterials,
    materials: [1.45, 2.15, 6.5],
    labor: 1.9,
    tearoff: 0.85,
    underlayment: 0.65,
    ventilation: 0.55,
    underlaymentLabel: "Synthetic Underlayment + Ice & Water Shield",
    ventilationLabel: "Ridge Vent & Flashing Kit",
    note: "Enter the measured roof surface area.",
  },
  storm: {
    label: "Storm Hail/Wind Restoration",
    roof: true,
    tiers: roofMaterials,
    materials: [1.55, 2.25, 6.6],
    labor: 2.2,
    tearoff: 1.05,
    underlayment: 0.75,
    ventilation: 0.65,
    underlaymentLabel: "Synthetic Underlayment + Ice & Water Shield",
    ventilationLabel: "Ridge Vent & Flashing Kit",
    note: "Enter the roof surface area affected by hail or wind. Include only the area being restored.",
  },
  siding: {
    label: "Siding Replacement",
    roof: false,
    tiers: [
      "Standard / Vinyl Siding",
      "Upgraded / Fiber Cement Siding",
      "Premium / Metal Siding",
    ],
    materials: [2.0, 3.75, 6.0],
    labor: 2.5,
    tearoff: 0.7,
    underlayment: 0.55,
    ventilation: 0.7,
    underlaymentLabel: "Weather Barrier + Moisture Wrap",
    ventilationLabel: "Trim, Corner Posts & Flashing Kit",
    note: "Enter the exterior wall area, excluding windows and doors.",
  },
  gutters: {
    label: "Gutters & Downspouts",
    roof: false,
    tiers: [
      "Standard / Aluminum Gutters",
      "Upgraded / Oversized Seamless Gutters",
      "Premium / Copper Gutters",
    ],
    materials: [4.5 / 12, 7 / 12, 22 / 12],
    labor: 4.5 / 12,
    tearoff: 0.1,
    underlayment: 0.08,
    ventilation: 0.12,
    underlaymentLabel: "Sealant, Hangers & Weatherproofing",
    ventilationLabel: "Drip Edge & Downspout Extensions",
    note: "Enter the roof area served by the gutters. Gutter length is estimated at 1 linear ft per 12 sq ft.",
  },
  full: {
    label: "Full Exterior Package",
    roof: true,
    tiers: [
      "Standard / Architectural Shingles + Vinyl + Aluminum",
      "Upgraded / Class 4 Shingles + Fiber Cement + Seamless Gutters",
      "Premium / Standing Seam Metal + Metal Siding + Copper Gutters",
    ],
    materials: [1.45 + 2.0 + 4.5 / 12, 2.15 + 3.75 + 7 / 12, 6.5 + 6.0 + 22 / 12],
    labor: 1.9 + 2.5 + 4.5 / 12,
    tearoff: 1.55,
    underlayment: 1.2,
    ventilation: 1.3,
    underlaymentLabel: "Synthetic Underlayment + Ice & Water Shield",
    ventilationLabel: "Ridge Vent & Flashing Kit",
    note: "Full package: roofing and siding are each priced for the entered area, plus gutters sized to that area.",
  },
};

const pitches: Record<PitchId, { label: string; factor: number }> = {
  low: { label: "Low (4/12)", factor: 0 },
  standard: { label: "Standard (6/12)", factor: 0.1 },
  steep: { label: "Steep / Complex (9/12+)", factor: 0.25 },
};

const storiesOptions: Record<StoriesId, { label: string; factor: number }> = {
  "1": { label: "1 Story", factor: 0 },
  "2": { label: "2 Story", factor: 0.1 },
  "3": { label: "3+ Story", factor: 0.2 },
};

const tierLabor = [1, 1.1, 1.35];


type Line = { label: string; basis: string; amount: number; details?: Line[] };

const cents = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const money = (value: number) => currency.format(value);
const num = (value: number) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);

export function EstimateCalculator() {
  const [projectId, setProjectId] = useState<ProjectId>("roof");
  const [area, setArea] = useState(2000);
  const [areaInput, setAreaInput] = useState("2000");
  const [tier, setTier] = useState<Tier>(0);
  const [pitch, setPitch] = useState<PitchId>("standard");
  const [stories, setStories] = useState<StoriesId>("1");
  const [margin, setMargin] = useState(20);
  const [addons, setAddons] = useState<Record<AddonId, boolean>>({
    tearoff: true,
    underlayment: true,
    ventilation: true,
    permits: true,
  });
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  const project = projects[projectId];
  const parsedArea = Number(areaInput);
  const areaValid =
    areaInput.trim() !== "" &&
    Number.isFinite(parsedArea) &&
    parsedArea >= MIN_AREA &&
    parsedArea <= MAX_AREA;

  const estimate = useMemo(() => {
    const p = projects[projectId];
    const squares = area / 100;
    const waste = 0.1;
    const orderedArea = area * (1 + waste);
    const gutterLength = area / 12;
    const gutterCost = projects.gutters.materials[tier] * 12;
    const lines: Line[] = [];

    let materialBasis = `${p.tiers[tier]} · ${num(area)} sq ft`;
    if (p.roof) materialBasis += ` (${num(squares)} roofing squares)`;
    if (projectId === "gutters") {
      materialBasis = `${p.tiers[tier]} · ${num(gutterLength)} linear ft`;
    }
    materialBasis += ` + 10% waste · ${money(projectId === "gutters" ? gutterCost : p.materials[tier])}/${projectId === "gutters" ? "linear ft" : "sq ft"}`;

    const primaryDetails: Line[] = [];
    if (projectId === "full") {
      const roof = projects.roof.materials[tier];
      const siding = projects.siding.materials[tier];
      const roofAmount = cents(orderedArea * roof);
      const sidingAmount = cents(orderedArea * siding);
      const gutterAmount = cents(gutterLength * (1 + waste) * gutterCost);
      primaryDetails.push(
        { label: "Roofing materials", basis: `${num(orderedArea)} sq ft incl. waste × ${money(roof)}`, amount: roofAmount },
        { label: "Siding materials", basis: `${num(orderedArea)} sq ft incl. waste × ${money(siding)}`, amount: sidingAmount },
        { label: "Gutters & downspouts", basis: `${num(gutterLength * (1 + waste))} linear ft incl. waste × ${money(gutterCost)}`, amount: gutterAmount },
      );
      lines.push({
        label: "Primary Materials",
        basis: `${num(area)} sq ft of roof (${num(squares)} roofing squares), ${num(area)} sq ft of siding, and ${num(gutterLength)} linear ft of gutters`,
        amount: cents(roofAmount + sidingAmount + gutterAmount),
        details: primaryDetails,
      });
    } else {
      lines.push({
        label: "Primary Materials",
        basis: materialBasis,
        amount: cents(orderedArea * p.materials[tier]),
      });
    }

    const accessories: Line[] = [];
    // Basic installation fasteners are always needed, even when protection add-ons are off.
    const fastenerRate = projectId === "gutters" ? 0.04 : projectId === "full" ? 0.2 : 0.12;
    accessories.push({
      label: "Fasteners & installation supplies",
      basis: `${num(area)} sq ft × ${money(fastenerRate)}`,
      amount: cents(area * fastenerRate),
    });
    if (addons.underlayment) {
      accessories.push({
        label: p.underlaymentLabel,
        basis: `${num(area)} sq ft × ${money(p.underlayment)}`,
        amount: cents(area * p.underlayment),
      });
    }
    if (addons.ventilation) {
      accessories.push({
        label: p.ventilationLabel,
        basis: `${num(area)} sq ft × ${money(p.ventilation)}`,
        amount: cents(area * p.ventilation),
      });
    }
    if (addons.underlayment || addons.ventilation) {
      lines.push({
        label: "Accessories, Underlayment, Flashing & Fasteners",
        basis: `${accessories.length} included accessory items`,
        amount: cents(accessories.reduce((sum, item) => sum + item.amount, 0)),
        details: accessories,
      });
    } else {
      const first = lines[0];
      const fastener = accessories[0];
      lines[0] = {
        ...first,
        amount: cents(first.amount + fastener.amount),
        details: [
          ...(first.details ?? [{ label: "Surface materials", basis: first.basis, amount: first.amount }]),
          fastener,
        ],
      };
    }

    if (addons.tearoff) {
      const dumpsters = Math.max(1, Math.ceil((area * (projectId === "full" ? 1.6 : projectId === "gutters" ? 0.25 : 1)) / 2500));
      const removal = cents(area * p.tearoff);
      const disposal = dumpsters * 450;
      lines.push({
        label: "Tear-Off, Haul-Away & Dumpster Disposal",
        basis: "Removal, loading, haul-away, and disposal",
        amount: cents(removal + disposal),
        details: [
          { label: "Tear-off & haul-away", basis: `${num(area)} sq ft × ${money(p.tearoff)}`, amount: removal },
          { label: "Dumpster rental", basis: `${dumpsters} dumpster${dumpsters === 1 ? "" : "s"} × ${money(450)}`, amount: disposal },
        ],
      });
    }

    const laborRate = p.labor * tierLabor[tier];
    const baseLabor = cents(area * laborRate);
    const pitchAdjustment = cents(baseLabor * pitches[pitch].factor);
    const storyAdjustment = cents(baseLabor * storiesOptions[stories].factor);
    lines.push({
      label: "Skilled Installation Labor",
      basis: `Base labor + ${Math.round(pitches[pitch].factor * 100)}% pitch/complexity + ${Math.round(storiesOptions[stories].factor * 100)}% height`,
      amount: cents(baseLabor + pitchAdjustment + storyAdjustment),
      details: [
        {
          label: "Base installation labor",
          basis: projectId === "gutters"
            ? `${num(gutterLength)} linear ft × ${money(laborRate * 12)}`
            : `${num(area)} sq ft × ${money(laborRate)}${tier > 0 ? " incl. material installation premium" : ""}`,
          amount: baseLabor,
        },
        {
          label: "Pitch / complexity adjustment",
          basis: `${pitches[pitch].label} · ${Math.round(pitches[pitch].factor * 100)}% of base labor`,
          amount: pitchAdjustment,
        },
        {
          label: "Multi-story adjustment",
          basis: `${storiesOptions[stories].label} · ${Math.round(storiesOptions[stories].factor * 100)}% of base labor`,
          amount: storyAdjustment,
        },
      ],
    });

    if (addons.permits) {
      const permit = projectId === "gutters" ? 125 : projectId === "full" ? 450 : 275;
      const inspection = projectId === "full" ? 250 : 150;
      const protectionRate = projectId === "full" ? 0.15 : 0.1;
      const protection = cents(area * protectionRate);
      lines.push({
        label: "Permits, Inspection & Jobsite Protection",
        basis: "Permit and inspection allowances plus jobsite protection",
        amount: cents(permit + inspection + protection),
        details: [
          { label: "Building permit allowance", basis: "Fixed allowance per project", amount: permit },
          { label: "Inspection allowance", basis: "Final inspection", amount: inspection },
          { label: "Jobsite protection & cleanup", basis: `${num(area)} sq ft × ${money(protectionRate)}`, amount: protection },
        ],
      });
    }

    const subtotal = cents(lines.reduce((sum, line) => sum + line.amount, 0));
    const overhead = cents(subtotal * margin / 100);
    const total = cents(subtotal + overhead);
    return {
      lines,
      subtotal,
      overhead,
      total,
      low: cents(total * 0.92),
      high: cents(total * 1.08),
      perSqFt: total / area,
      perSquare: total / squares,
    };
  }, [projectId, area, tier, pitch, stories, margin, addons]);

  const text = useMemo(() => {
    const out = [
      "TRUE NORTH DATA SERVICES",
      "Contractor Estimate — Itemized Breakdown",
      "",
      `Project Type: ${project.label}`,
      `Area: ${num(area)} sq ft${project.roof ? ` (${num(area / 100)} roofing squares)` : ""}`,
      `Material Tier: ${project.tiers[tier]}`,
      `Roof Pitch / Job Complexity: ${pitches[pitch].label}`,
      `Stories: ${storiesOptions[stories].label}`,
      "",
      "ITEMIZED COSTS",
    ];
    for (const line of estimate.lines) {
      out.push(`${line.label}: ${money(line.amount)}`);
      out.push(`  ${line.basis}`);
      for (const detail of line.details ?? []) {
        out.push(`  - ${detail.label}: ${money(detail.amount)} (${detail.basis})`);
      }
    }
    const excluded = (Object.keys(addons) as AddonId[])
      .filter((key) => !addons[key])
      .map((key) => addonLabel(key, projectId));
    if (excluded.length) out.push("", `Not included: ${excluded.join(", ")}`);
    out.push(
      "",
      `Direct Job Cost Subtotal: ${money(estimate.subtotal)}`,
      `Overhead & Profit Margin (${margin}% of direct job cost): ${money(estimate.overhead)}`,
      `Estimated Total: ${money(estimate.total)}`,
      `Low–High Market Range (±8%): ${money(estimate.low)} – ${money(estimate.high)}`,
      `Cost per Sq Ft: ${money(estimate.perSqFt)}`,
    );
    if (project.roof) out.push(`Cost per Roofing Square: ${money(estimate.perSquare)}`);
    out.push("", "Planning estimates only. Customize to local supplier and labor rates. Not a binding quote.");
    return out.join("\n");
  }, [project, projectId, area, tier, pitch, stories, estimate, margin, addons]);

  useEffect(() => {
    setCopyState("idle");
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, [text]);

  async function handleCopy() {
    const ok = await copyText(text);
    setCopyState(ok ? "copied" : "failed");
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopyState("idle"), 3000);
  }

  function syncAreaBlur() {
    let next = area;
    if (areaInput.trim() !== "" && Number.isFinite(parsedArea)) {
      next = Math.min(MAX_AREA, Math.max(MIN_AREA, parsedArea));
    }
    setArea(next);
    setAreaInput(String(next));
  }

  return (
    <section className="ec-section" id="estimate-calculator" aria-labelledby="estimate-calculator-title">
      <div className="ec-bg" aria-hidden="true" />
      <div className="ec-inner">
        <div className="ec-heading">
          <div>
            <p className="ec-eyebrow">Contractor planning tools</p>
            <h2 id="estimate-calculator-title">Estimate Calculator</h2>
          </div>
          <p className="ec-intro">
            Build an exterior project estimate and see every material, labor, and overhead cost.
            Adjust the scope to update your breakdown instantly.
          </p>
        </div>

        <div className="ec-grid">
          <div className="ec-panel ec-controls">
            <div className="ec-panel-head">
              <h3>Project Details</h3>
              <span>01 / Scope</span>
            </div>

            <div className="ec-field">
              <label className="ec-label" htmlFor="ec-project">Project Type</label>
              <select
                id="ec-project"
                value={projectId}
                onChange={(event) => setProjectId(event.target.value as ProjectId)}
              >
                {(Object.keys(projects) as ProjectId[]).map((id) => (
                  <option key={id} value={id}>{projects[id].label}</option>
                ))}
              </select>
            </div>

            <div className="ec-field">
              <div className="ec-field-top">
                <label className="ec-label" htmlFor="ec-area">Area (sq ft)</label>
                <output className="ec-area-equivalent" htmlFor="ec-area">
                  {project.roof
                    ? `${num(area / 100)} roofing squares`
                    : projectId === "gutters"
                      ? `≈ ${num(area / 12)} linear ft of gutters`
                      : `${num(area)} sq ft of wall`}
                </output>
              </div>
              <div className="ec-area-row">
                <input
                  id="ec-area-range"
                  type="range"
                  min={MIN_AREA}
                  max={MAX_AREA}
                  step={50}
                  value={area}
                  aria-label="Area slider in square feet"
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    setArea(value);
                    setAreaInput(String(value));
                  }}
                />
                <input
                  id="ec-area"
                  type="number"
                  inputMode="decimal"
                  min={MIN_AREA}
                  max={MAX_AREA}
                  step="any"
                  value={areaInput}
                  aria-invalid={!areaValid}
                  aria-describedby="ec-area-help"
                  onChange={(event) => {
                    const value = event.target.value;
                    setAreaInput(value);
                    const parsed = Number(value);
                    if (value.trim() !== "" && Number.isFinite(parsed) && parsed >= MIN_AREA && parsed <= MAX_AREA) {
                      setArea(parsed);
                    }
                  }}
                  onBlur={syncAreaBlur}
                />
              </div>
              <div className="ec-range-labels" aria-hidden="true">
                <span>600 sq ft</span>
                <span>6,000 sq ft</span>
              </div>
              <p id="ec-area-help" className={areaValid ? "ec-help" : "ec-help ec-error"}>
                {areaValid
                  ? project.note
                  : `Enter an area from 600 to 6,000 sq ft. Showing the estimate for ${num(area)} sq ft until corrected.`}
              </p>
            </div>

            <div className="ec-field">
              <label className="ec-label" htmlFor="ec-tier">Material Tier</label>
              <select id="ec-tier" value={tier} onChange={(event) => setTier(Number(event.target.value) as Tier)}>
                {project.tiers.map((label, index) => (
                  <option key={label} value={index}>{label}</option>
                ))}
              </select>
            </div>

            <fieldset className="ec-field ec-fieldset">
              <legend className="ec-label">Roof Pitch / Job Complexity</legend>
              <div className="ec-options">
                {(Object.keys(pitches) as PitchId[]).map((id) => (
                  <label key={id} className={`ec-option${pitch === id ? " is-selected" : ""}`}>
                    <input type="radio" name="ec-pitch" value={id} checked={pitch === id} onChange={() => setPitch(id)} />
                    <span>{pitches[id].label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="ec-field ec-fieldset">
              <legend className="ec-label">Stories</legend>
              <div className="ec-options">
                {(Object.keys(storiesOptions) as StoriesId[]).map((id) => (
                  <label key={id} className={`ec-option${stories === id ? " is-selected" : ""}`}>
                    <input type="radio" name="ec-stories" value={id} checked={stories === id} onChange={() => setStories(id)} />
                    <span>{storiesOptions[id].label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="ec-field ec-fieldset">
              <legend className="ec-label">Add-Ons / Scope</legend>
              <div className="ec-addons">
                {(Object.keys(addons) as AddonId[]).map((id) => (
                  <label key={id} className={`ec-addon${addons[id] ? " is-selected" : ""}`}>
                    <input
                      type="checkbox"
                      checked={addons[id]}
                      onChange={(event) => {
                        const checked = event.target.checked;
                        setAddons((current) => ({ ...current, [id]: checked }));
                      }}
                    />
                    <span>{addonLabel(id, projectId)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="ec-field">
              <div className="ec-field-top">
                <label className="ec-label" htmlFor="ec-margin">Overhead &amp; Profit Margin</label>
                <output className="ec-margin" htmlFor="ec-margin">{margin}%</output>
              </div>
              <input
                id="ec-margin"
                type="range"
                min={10}
                max={40}
                step={1}
                value={margin}
                onChange={(event) => setMargin(Number(event.target.value))}
              />
              <div className="ec-range-labels ec-margin-labels" aria-hidden="true">
                <span>10%</span>
                <span>40%</span>
              </div>
              <p className="ec-help">Added as a percentage of direct job cost.</p>
            </div>
          </div>

          <div className="ec-panel ec-results">
            <div className="ec-panel-head">
              <h3>Itemized Breakdown</h3>
              <span>02 / Live estimate</span>
            </div>

            <p className="ec-summary">
              {project.label} <span aria-hidden="true">·</span> {num(area)} sq ft
              {project.roof ? ` · ${num(area / 100)} roofing squares` : ""}
            </p>

            <table className="ec-table">
              <caption className="sr-only">Itemized estimate for {project.label}</caption>
              <thead>
                <tr>
                  <th scope="col">Category &amp; basis</th>
                  <th scope="col">Amount</th>
                </tr>
              </thead>
              <tbody>
                {estimate.lines.map((line) => (
                  <tr key={line.label}>
                    <th scope="row">
                      <span className="ec-line-label">{line.label}</span>
                      {!line.details && <span className="ec-basis">{line.basis}</span>}
                      {line.details && (
                        <ul className="ec-details">
                          {line.details.map((detail) => (
                            <li key={detail.label}>
                              <span>
                                <span className="ec-detail-name">{detail.label}</span>
                                <span className="ec-detail-basis">{detail.basis}</span>
                              </span>
                              <span className="ec-detail-amount">{money(detail.amount)}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </th>
                    <td>{money(line.amount)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="ec-subtotal">
                  <th scope="row">Direct Job Cost Subtotal</th>
                  <td>{money(estimate.subtotal)}</td>
                </tr>
                <tr>
                  <th scope="row">
                    <span className="ec-line-label">Overhead &amp; Profit Margin ({margin}%)</span>
                    <span className="ec-basis">{margin}% × {money(estimate.subtotal)} direct job cost</span>
                  </th>
                  <td>{money(estimate.overhead)}</td>
                </tr>
              </tfoot>
            </table>

            <div className="ec-total">
              <span>Estimated Total</span>
              <strong data-testid="estimate-total">{money(estimate.total)}</strong>
            </div>

            <div className={`ec-metrics${project.roof ? "" : " ec-metrics-two"}`}>
              <div>
                <span>Low–High Market Range (±8%)</span>
                <strong>{money(estimate.low)} – {money(estimate.high)}</strong>
              </div>
              <div>
                <span>Cost per Sq Ft</span>
                <strong>{money(estimate.perSqFt)}</strong>
              </div>
              {project.roof && (
                <div>
                  <span>Cost per Roofing Square</span>
                  <strong>{money(estimate.perSquare)}</strong>
                </div>
              )}
            </div>

            <p className="sr-only" aria-live="polite">Estimated total {money(estimate.total)}</p>

            <button className="ec-copy" type="button" onClick={handleCopy} disabled={!areaValid}>
              <span aria-live="polite">{copyState === "copied" ? "Copied!" : "Copy Itemized Breakdown"}</span>
            </button>
            {copyState === "failed" && (
              <div className="ec-copy-fallback">
                <p role="alert">Could not copy automatically. Select and copy the estimate below.</p>
                <textarea readOnly value={text} aria-label="Plain-text estimate" onFocus={(event) => event.target.select()} />
              </div>
            )}
            <p className="ec-disclaimer">
              These figures are planning estimates and can be customized to local supplier and labor rates.
              Obtain an on-site quote before starting work.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function addonLabel(id: AddonId, projectId: ProjectId) {
  switch (id) {
    case "tearoff":
      return "Tear-Off & Dumpster Disposal";
    case "underlayment":
      return projects[projectId].underlaymentLabel;
    case "ventilation":
      return projects[projectId].ventilationLabel;
    case "permits":
      return "Permit & Inspection Package";
  }
}
