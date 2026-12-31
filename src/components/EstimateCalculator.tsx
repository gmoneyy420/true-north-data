"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { EstimatorIntro } from "@/components/EstimatorIntro";
import { DEFAULT_ESTIMATE_MARGIN, TRADES } from "@/lib/constructionTrades";
import { copyText } from "@/lib/inquiryMailto";

type ProjectId = "roof" | "storm" | "siding" | "gutters" | "full";
type Tier = 0 | 1 | 2;
type PitchId = "low" | "standard" | "steep";
type StoriesId = "1" | "2" | "3";
type AddonId = "tearoff" | "underlayment" | "ventilation" | "permits";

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
    materials: [1.49015, 2.1561, 3.97424],
    labor: 1.40,
    tearoff: 0.45,
    underlayment: 0.25,
    ventilation: 0.18,
    underlaymentLabel: "Synthetic Underlayment + Ice & Water Shield",
    ventilationLabel: "Ridge Vent & Flashing Kit",
    note: "Enter the measured roof surface area.",
  },
  storm: {
    label: "Storm Hail/Wind Restoration",
    roof: true,
    tiers: roofMaterials,
    materials: [1.5498, 2.2423, 4.1332],
    labor: 1.46,
    tearoff: 0.48,
    underlayment: 0.27,
    ventilation: 0.19,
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
    materials: [2.8139, 4.8364, 7.0348],
    labor: 2.638,
    tearoff: 0.6,
    underlayment: 0.4,
    ventilation: 0.5,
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
    materials: [5 / 12, 6.9564 / 12, 21.7389 / 12],
    labor: 4.5 / 12,
    tearoff: 0.05,
    underlayment: 0.04,
    ventilation: 0.06,
    underlaymentLabel: "Sealant, Hangers & Weatherproofing",
    ventilationLabel: "Drip Edge & Downspout Extensions",
    note: "Enter the total gutter length in linear feet.",
  },
  full: {
    label: "Full Exterior Package",
    roof: true,
    tiers: [
      "Standard / Architectural Shingles + Vinyl + Aluminum",
      "Upgraded / Class 4 Shingles + Fiber Cement + Seamless Gutters",
      "Premium / Standing Seam Metal + Metal Siding + Copper Gutters",
    ],
    materials: [4.3041, 6.9925, 11.009],
    labor: 1.40,
    tearoff: 0.45,
    underlayment: 0.25,
    ventilation: 0.18,
    underlaymentLabel: "Synthetic Underlayment + Ice & Water Shield",
    ventilationLabel: "Ridge Vent & Flashing Kit",
    note: "Full package: roofing and siding are each priced for the entered area, plus gutters sized to that area.",
  },
};

const pitches: Record<PitchId, { label: string; factor: number }> = {
  low: { label: "Low (4/12)", factor: 0 },
  standard: { label: "Standard (6/12)", factor: 0 },
  steep: { label: "Steep / Complex (9/12+)", factor: 0.15 },
};

const storiesOptions: Record<StoriesId, { label: string; factor: number }> = {
  "1": { label: "1 Story", factor: 0 },
  "2": { label: "2 Story", factor: 0.1 },
  "3": { label: "3+ Story", factor: 0.2 },
};

const tierLabor = [1, 1.1, 1.35];

// Keep the Full Exterior Package at its existing gutter rates.
const fullPackageGutters = {
  materials: [3.432, 5.4911, 17.1598],
  labor: [4.1184, 4.8048, 10.2959],
};

type Line = { label: string; basis: string; amount: number; qty?: string; rate?: string; details?: Line[] };

const cents = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const money = (value: number) => currency.format(value);
const num = (value: number) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);

export function EstimateCalculator() {
  const [projectId, setProjectId] = useState<ProjectId>("roof");
  const [area, setArea] = useState(0);
  const [areaInput, setAreaInput] = useState("");
  const [squaresInput, setSquaresInput] = useState<string | null>(null);
  const [tier, setTier] = useState<Tier>(0);
  const [pitch, setPitch] = useState<PitchId>("standard");
  const [stories, setStories] = useState<StoriesId>("1");
  const [margin, setMargin] = useState(DEFAULT_ESTIMATE_MARGIN);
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

  const wastePct = area > 0 ? (pitch === "low" ? 8 : pitch === "standard" ? 10 : 15) : 0;
  const waste = wastePct / 100;

  const project = projects[projectId];
  const parsedArea = Number(areaInput);
  const areaValid =
    areaInput.trim() !== "" &&
    Number.isFinite(parsedArea) &&
    parsedArea > 0 &&
    parsedArea <= MAX_AREA;

  const estimate = useMemo(() => {
    const p = projects[projectId];
    const squares = area / 100;
    const orderedArea = area * (1 + waste);
    const gutterLength = area / 12;
    const gutterCost = projectId === "full" ? fullPackageGutters.materials[tier] : projects.gutters.materials[tier] * 12;
    const lines: Line[] = [];

    let materialBasis = `${p.tiers[tier]} · ${num(area)} sq ft`;
    if (p.roof) materialBasis += ` (${num(squares)} roofing squares)`;
    if (projectId === "gutters") {
      materialBasis = `${p.tiers[tier]} · ${num(gutterLength)} linear ft`;
    }
    materialBasis += ` + ${wastePct}% waste · ${money(projectId === "gutters" ? gutterCost : p.materials[tier])}/${projectId === "gutters" ? "linear ft" : "sq ft"}`;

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
    const fastenerRate = 0.06;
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
        label: p.roof ? "Accessories, Underlayment, Flashing & Fasteners" : "Accessories, Flashing & Fasteners",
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
      const dumpsters = Math.max(1, Math.ceil(area / 2500));
      const removal = cents(area * p.tearoff);
      const disposal = dumpsters * 300;
      lines.push({
        label: "Tear-Off, Haul-Away & Dumpster Disposal",
        basis: "Removal, loading, haul-away, and disposal",
        amount: cents(removal + disposal),
        details: [
          { label: "Tear-off & haul-away", basis: `${num(area)} sq ft × ${money(p.tearoff)}`, amount: removal },
          { label: "Dumpster rental", basis: `${dumpsters} dumpster${dumpsters === 1 ? "" : "s"} × ${money(300)}`, amount: disposal },
        ],
      });
    }

    const laborRate = projectId === "siding"
      ? TRADES.siding.options[[0, 1, 4][tier]].labor
      : projectId === "gutters"
        ? TRADES.gutters.options[tier].labor / 12
        : p.labor * tierLabor[tier];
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
      const permit = 150;
      const inspection = 100;
      const protectionRate = 0.04;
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

    if (projectId === "siding" || projectId === "gutters") {
      const option = projectId === "siding" ? TRADES.siding.options[[0, 1, 4][tier]] : TRADES.gutters.options[tier];
      const quantity = projectId === "gutters" ? gutterLength : area;
      const laborAdjustment = 1 + pitches[pitch].factor + storiesOptions[stories].factor;
      const exterior: Line[] = [
        {
          label: "Primary Materials",
          basis: option.label + " · " + num(quantity) + " " + option.unit + " + " + wastePct + "% waste · " + money(option.material) + "/" + option.unit,
          amount: cents(quantity * (1 + waste) * option.material),
        },
        {
          label: "Skilled Installation Labor",
          basis: option.label + " · " + num(quantity) + " " + option.unit + " × " + money(option.labor) + (laborAdjustment > 1 ? " + complexity/height adjustment" : ""),
          amount: cents(quantity * option.labor * laborAdjustment),
        },
      ];
      if (addons.tearoff) exterior.push({
        label: "Demolition & Disposal",
        basis: "Removal, preparation, and haul-away",
        amount: cents(quantity * option.prep + (area > 0 ? option.disposal : 0)),
      });
      const extras = TRADES[projectId].extras ?? [];
      if (addons.underlayment && extras[0]) exterior.push({
        label: extras[0].label,
        basis: num(quantity) + " " + option.unit + " × " + money(extras[0].rate),
        amount: cents(quantity * extras[0].rate),
      });
      if (addons.ventilation && extras[1]) exterior.push({
        label: extras[1].label,
        basis: num(quantity) + " " + option.unit + " × " + money(extras[1].rate),
        amount: cents(quantity * extras[1].rate),
      });
      if (addons.permits) exterior.push({
        label: "Permits & Inspection",
        basis: "Permit and inspection allowance",
        amount: area > 0 ? option.permit : 0,
      });
      lines.splice(0, lines.length, ...exterior);
    } else if (projectId === "full") {
      const sidingOption = TRADES.siding.options[[0, 1, 4][tier]];
      const gutterOption = { labor: fullPackageGutters.labor[tier] };
      const laborAdjustment = 1 + pitches[pitch].factor + storiesOptions[stories].factor;
      lines.push({
        label: "Siding & Gutter Installation Labor",
        basis: num(area) + " sq ft siding and " + num(gutterLength) + " linear ft gutters",
        amount: cents((area * sidingOption.labor + gutterLength * gutterOption.labor) * laborAdjustment),
      });
    }

    if (area <= 0) {
      const zeroLines = lines.map((line) => ({
        ...line,
        basis: projectId === "gutters" ? "0 linear ft" : "0 sq ft",
        amount: 0,
        details: line.details?.map((detail) => ({ ...detail, basis: "0", amount: 0 })),
      }));
      return { lines: zeroLines, subtotal: 0, overhead: 0, total: 0, low: 0, high: 0, perSqFt: 0, perSquare: 0 };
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
  }, [projectId, area, tier, pitch, stories, margin, addons, waste, wastePct]);

  const text = useMemo(() => {
    const out = [
      "TRUE NORTH DATA SERVICES",
      "Contractor Estimate — Itemized Breakdown",
      "",
      `Project Type: ${project.label}`,
      projectId === "gutters" ? `Gutter Length: ${num(area / 12)} linear ft` : `Area: ${num(area)} sq ft${project.roof ? ` (${num(area / 100)} roofing squares)` : ""}`,
      `Material Tier: ${project.tiers[tier]}`,
      `Roof Pitch / Job Complexity: ${pitches[pitch].label}`,
      `Stories: ${storiesOptions[stories].label}`,
      `Waste Factor: ${wastePct}%`,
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
      projectId === "gutters" ? `Cost per Linear Ft: ${money(estimate.perSqFt * 12)}` : `Cost per Sq Ft: ${money(estimate.perSqFt)}`,
    );
    if (project.roof) out.push(`Cost per Roofing Square: ${money(estimate.perSquare)}`);
    out.push("", "Planning estimates only. Customize to local supplier and labor rates. Not a binding quote.");
    return out.join("\n");
  }, [project, projectId, area, tier, pitch, stories, estimate, margin, addons, wastePct]);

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

  function changeProject(next: ProjectId) {
    if (next === projectId) return;
    setProjectId(next);
    setArea(0);
    setAreaInput("");
    setSquaresInput(null);
    setTier(0);
    setPitch("standard");
    setStories("1");
    setMargin(DEFAULT_ESTIMATE_MARGIN);
    const roofProject = projects[next].roof;
    setAddons({
      tearoff: roofProject,
      underlayment: roofProject,
      ventilation: roofProject,
      permits: roofProject,
    });
    setCopyState("idle");
  }

  function handlePrint() {
    window.print();
  }

  function enterArea(value: string, multiplier = 1) {
    const isGutter = projectId === "gutters";
    const entered = Number(value) * multiplier;
    const next =
      value.trim() !== "" && Number.isFinite(entered) && entered > 0 && entered <= MAX_AREA
        ? (isGutter ? entered * 12 : entered)
        : 0;
    setArea(next);
    setAreaInput(value.trim() === "" ? "" : String(entered));
  }

  return (
    <section className="ec-section" id="estimate-calculator" aria-labelledby="estimate-calculator-title">
      <div className="ec-bg" aria-hidden="true" />
      <div className="ec-inner">
        <EstimatorIntro />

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
                onChange={(event) => changeProject(event.target.value as ProjectId)}
              >
                {(Object.keys(projects) as ProjectId[]).map((id) => (
                  <option key={id} value={id}>{projects[id].label}</option>
                ))}
              </select>
            </div>

            <div className="ec-field">
              <div className="ec-field-top">
                <label className="ec-label" htmlFor="ec-area">{projectId === "gutters" ? "Gutter Length (linear ft)" : "Area (sq ft)"}</label>
                <output className="ec-area-equivalent" htmlFor="ec-area">
                  {project.roof
                    ? `${num(area / 100)} roofing squares`
                    : projectId === "gutters"
                      ? `${num(area / 12)} linear ft of gutters`
                      : `${num(area)} sq ft of wall`}
                </output>
              </div>
              <div className="ec-area-row">
                <input
                  id="ec-area-range"
                  type="range"
                  min={0}
                  max={projectId === "gutters" ? 1000 : MAX_AREA}
                  step={projectId === "gutters" ? 5 : 50}
                  value={projectId === "gutters" ? Math.min(area / 12, 1000) : area}
                  aria-label={projectId === "gutters" ? "Gutter length slider in linear feet" : "Area slider in square feet"}
                  onChange={(event) => enterArea(event.target.value)}
                />
                <input
                  id="ec-area"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={MAX_AREA}
                  step="any"
                  value={areaInput}
                  placeholder="0"
                  aria-invalid={!areaValid && areaInput.trim() !== "" && parsedArea !== 0}
                  aria-describedby="ec-area-help"
                  onChange={(event) => enterArea(event.target.value)}
                />
              </div>
              <div className="ec-range-labels" aria-hidden="true">
                <span>{projectId === "gutters" ? "0 linear ft" : "0 sq ft"}</span>
                <span>{projectId === "gutters" ? "1,000 linear ft" : "6,000 sq ft"}</span>
              </div>
              <p id="ec-area-help" className={!areaValid && areaInput.trim() !== "" && parsedArea !== 0 ? "ec-help ec-error" : "ec-help"}>
                {!areaValid && areaInput.trim() !== "" && parsedArea !== 0
                  ? projectId === "gutters"
                    ? "Enter a length greater than 0 and up to 6,000 linear ft. The estimate is $0 until corrected."
                    : "Enter an area greater than 0 and up to 6,000 sq ft. The estimate is $0 until corrected."
                  : project.note}
              </p>
            </div>

            {project.roof && (
              <div className="ec-field">
                <label className="ec-label" htmlFor="ec-squares">Or enter roofing squares</label>
                <input
                  id="ec-squares"
                  className="ec-squares-input"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={MAX_AREA / 100}
                  step="any"
                  placeholder="0"
                  value={
                    squaresInput !== null && (squaresInput === "" ? areaInput === "" : Number(squaresInput) * 100 === Number(areaInput))
                      ? squaresInput
                      : areaInput === ""
                        ? ""
                        : String(Number(areaInput) / 100)
                  }
                  aria-describedby="ec-squares-help"
                  onChange={(event) => {
                    setSquaresInput(event.target.value);
                    enterArea(event.target.value, 100);
                  }}
                />
                <p id="ec-squares-help" className="ec-help">1 roofing square = 100 sq ft.</p>
              </div>
            )}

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
              <h3>Detailed Job Breakdown</h3>
              <span>02 / Live estimate</span>
            </div>

            <p className="ec-summary">
              {project.label} <span aria-hidden="true">·</span> {projectId === "gutters" ? num(area / 12) + " linear ft" : num(area) + " sq ft"}
              {project.roof ? ` · ${num(area / 100)} roofing squares` : ""}
            </p>

            {area <= 0 && (
              <p className="ec-help" data-testid="estimate-empty-prompt">
                Enter job details above to calculate live line-item pricing
              </p>
            )}

            <table className="ec-table">
              <caption className="sr-only">Itemized estimate for {project.label}</caption>
              <thead>
                <tr>
                  <th scope="col">Category &amp; basis</th>
                  <th scope="col">Qty</th>
                  <th scope="col">Unit rate</th>
                  <th scope="col">Subtotal</th>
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
                    <td data-label="Qty">{lineQty(line.label, area, waste, projectId)}</td>
                    <td data-label="Unit rate">{lineRate(line.label, line.amount, area, waste, projectId)}</td>
                    <td data-label="Subtotal">{money(line.amount)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="ec-subtotal">
                  <th scope="row">Direct Job Cost Subtotal</th>
                  <td />
                  <td />
                  <td>{money(estimate.subtotal)}</td>
                </tr>
                <tr>
                  <th scope="row">
                    <span className="ec-line-label">Overhead &amp; Profit Margin ({area > 0 ? margin : 0}%)</span>
                    <span className="ec-basis">{margin}% × {money(estimate.subtotal)} direct job cost</span>
                  </th>
                  <td data-label="Qty">{area > 0 ? 1 : 0}</td>
                  <td data-label="Unit rate">{area > 0 ? margin : 0}%</td>
                  <td data-label="Subtotal">{money(estimate.overhead)}</td>
                </tr>
              </tfoot>
            </table>

            <div className="ec-total">
              <span>Estimated Job Total</span>
              <strong data-testid="estimate-total">{money(estimate.total)}</strong>
            </div>

            <div className={`ec-metrics${project.roof ? "" : " ec-metrics-two"}`}>
              <div>
                <span>Low–High Market Range (±8%)</span>
                <strong>{money(estimate.low)} – {money(estimate.high)}</strong>
              </div>
              <div>
                <span>{projectId === "gutters" ? "Per Linear Ft Rate" : "Per Sq Ft Rate"}</span>
                <strong>{money(projectId === "gutters" ? estimate.perSqFt * 12 : estimate.perSqFt)}</strong>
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
              <span aria-live="polite">{copyState === "copied" ? "Copied!" : "Copy Detailed Estimate"}</span>
            </button>
            {copyState === "failed" && (
              <div className="ec-copy-fallback">
                <p role="alert">Could not copy automatically. Select and copy the estimate below.</p>
                <textarea readOnly value={text} aria-label="Plain-text estimate" onFocus={(event) => event.target.select()} />
              </div>
            )}
            <button className="ec-copy ec-print" type="button" onClick={handlePrint} disabled={!areaValid}>
              Print / Save PDF
            </button>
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
      return projects[projectId].roof ? "Tear-Off & Dumpster Disposal" : "Demolition & Disposal";
    case "underlayment":
      if (projectId === "siding" || projectId === "gutters") return TRADES[projectId].extras?.[0].label ?? "Exterior accessories";
      return projects[projectId].underlaymentLabel;
    case "ventilation":
      if (projectId === "siding" || projectId === "gutters") return TRADES[projectId].extras?.[1].label ?? "Exterior accessories";
      return projects[projectId].ventilationLabel;
    case "permits":
      return "Permit & Inspection Package";
  }
}

function lineQuantity(label: string, area: number, waste: number, projectId: ProjectId) {
  const gutter = projectId === "gutters";
  const qty = gutter ? area / 12 : area;
  return {
    qty: label === "Primary Materials" ? qty * (1 + waste) : qty,
    unit: gutter ? "lin ft" : "sq ft",
  };
}

function lineQty(label: string, area: number, waste: number, projectId: ProjectId) {
  if (label.startsWith("Permits")) return area > 0 ? "1 job" : "0";
  if (label === "Demolition & Disposal") return area > 0 ? "1 job" : "0";
  const { qty, unit } = lineQuantity(label, area, waste, projectId);
  return num(qty) + " " + unit;
}

function lineRate(label: string, amount: number, area: number, waste: number, projectId: ProjectId) {
  if (label.startsWith("Permits") || label === "Demolition & Disposal") return money(amount);
  const { qty, unit } = lineQuantity(label, area, waste, projectId);
  return money(qty > 0 ? amount / qty : 0) + "/" + unit;
}
