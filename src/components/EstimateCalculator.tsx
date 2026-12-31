"use client";

import { useEffect, useMemo, useRef, useState, type DragEvent } from "react";
import { copyText } from "@/lib/inquiryMailto";
import {
  DAMAGE_LEVELS,
  PHOTO_VIEWS,
  REFERENCE_SCALES,
  estimateFromPhoto,
  extractFeatures,
  loadImage,
  makeDemoPhoto,
  suggestedDamage,
  wasteFactor,
  type DamageSeverity,
  type PhotoEstimate,
  type PhotoView,
  type ReferenceScale,
} from "@/lib/photoEstimate";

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


type Line = { label: string; basis: string; amount: number; qty?: string; rate?: string; details?: Line[] };

type JobPhoto = {
  id: string;
  name: string;
  url: string;
  view: PhotoView;
  status: "analyzing" | "done" | "error";
  estimate?: PhotoEstimate;
  error?: string;
};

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
  const [margin, setMargin] = useState(20);
  const [addons, setAddons] = useState<Record<AddonId, boolean>>({
    tearoff: true,
    underlayment: true,
    ventilation: true,
    permits: true,
  });
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [photos, setPhotos] = useState<JobPhoto[]>([]);
  const [reference, setReference] = useState<ReferenceScale>("door");
  const [damage, setDamage] = useState<DamageSeverity>("none");
  const [damageTouched, setDamageTouched] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [photoArea, setPhotoArea] = useState<number | null>(null);
  const [areaSource, setAreaSource] = useState<"manual" | "photo">("manual");
  const fileInput = useRef<HTMLInputElement | null>(null);
  const photosRef = useRef<JobPhoto[]>([]);
  photosRef.current = photos;
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  const analyzed = photos.filter((photo) => photo.status === "done" && photo.estimate);
  const analyzing = photos.some((photo) => photo.status === "analyzing");
  const complexity = analyzed.length
    ? analyzed.reduce((sum, photo) => sum + (photo.estimate?.features.roofEdgeDensity ?? 0), 0) / analyzed.length
    : 0;
  const wastePct = area > 0 ? wasteFactor(pitch, damage, complexity) : 0;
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
    const gutterCost = projects.gutters.materials[tier] * 12;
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

    if (area <= 0) {
      const zeroLines = lines.map((line) => ({
        ...line,
        basis: "0 sq ft",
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

  const inspectionNotes = useMemo(() => {
    if (!analyzed.length) return [] as string[];
    const notes: string[] = [];
    const views = Array.from(new Set(analyzed.map((photo) => PHOTO_VIEWS[photo.view].label)));
    notes.push(`Photo Inspection: ${analyzed.length} job photo${analyzed.length === 1 ? "" : "s"} analyzed on this device (${views.join(", ")}).`);
    const avg = (pick: (e: PhotoEstimate) => number) =>
      analyzed.reduce((sum, photo) => sum + pick(photo.estimate as PhotoEstimate), 0) / analyzed.length;
    notes.push(
      `Surface coverage: structure fills about ${Math.round(avg((e) => e.features.structureShare) * 100)}% of the frame; sky ${Math.round(avg((e) => e.features.skyShare) * 100)}%, vegetation and lawn ${Math.round(avg((e) => e.features.vegetationShare) * 100)}%.`,
    );
    notes.push(
      `Edge & texture analysis: ${complexity > 0.16 ? "complex roof lines, valleys, or multiple facets detected" : complexity > 0.09 ? "moderate roof-line complexity detected" : "simple roof lines detected"} (edge density ${(complexity * 100).toFixed(1)}%).`,
    );
    notes.push(
      `Reference scale calibration: ${REFERENCE_SCALES[reference].label}. ${storiesOptions[stories].label}, ${pitches[pitch].label} pitch.`,
    );
    notes.push(`Damage severity: ${DAMAGE_LEVELS[damage].label}. Recommended waste factor ${wastePct}%.`);
    if (photoArea) notes.push(`Photo-estimated area: ${num(photoArea)} sq ft${areaSource === "photo" ? " (applied to this estimate)" : " (manual area currently applied)"}.`);
    notes.push("Photo estimates are planning figures from image proportions and the selected reference scale. Confirm with an on-site measurement.");
    return notes;
  }, [analyzed, complexity, reference, stories, pitch, damage, wastePct, photoArea, areaSource]);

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
      `Waste Factor: ${wastePct}%`,
      ...(analyzed.length
        ? [
            `Photo Estimate: ${analyzed.length} job photo${analyzed.length === 1 ? "" : "s"} analyzed · Damage severity: ${DAMAGE_LEVELS[damage].label}`,
            ...inspectionNotes,
          ]
        : []),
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
  }, [project, projectId, area, tier, pitch, stories, estimate, margin, addons, wastePct, analyzed.length, damage]);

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



  function applyArea(value: number, source: "manual" | "photo") {
    const next = Math.min(MAX_AREA, Math.max(0, Math.round(value)));
    setArea(next);
    setAreaInput(String(next));
    setAreaSource(source);
  }

  function areaForPhoto(estimate: PhotoEstimate, id: ProjectId) {
    if (id === "siding") return estimate.wallSqFt;
    return estimate.roofSqFt;
  }

  function combinedPhotoArea(list: JobPhoto[], id: ProjectId) {
    const done = list.filter((photo) => photo.status === "done" && photo.estimate);
    if (!done.length) return null;
    // Prefer the most reliable views: aerial first, then elevations, then close-ups.
    const weight: Record<PhotoView, number> = { aerial: 3, front: 2, side: 2, gutter: 1, damage: 1 };
    let total = 0;
    let weights = 0;
    for (const photo of done) {
      const w = weight[photo.view];
      total += areaForPhoto(photo.estimate as PhotoEstimate, id) * w;
      weights += w;
    }
    return Math.round(total / weights);
  }

  async function analyzePhoto(id: string, url: string, view: PhotoView) {
    try {
      const image = await loadImage(url);
      const features = extractFeatures(image);
      const settings = { reference, stories, pitch };
      const estimate = estimateFromPhoto(features, view, settings.reference, settings.stories, settings.pitch);
      // Keep the analyzing step visible briefly so the progress state is readable.
      await new Promise((resolve) => window.setTimeout(resolve, 650));
      setPhotos((current) => current.map((photo) => (photo.id === id ? { ...photo, status: "done", estimate } : photo)));
    } catch (error) {
      setPhotos((current) =>
        current.map((photo) =>
          photo.id === id ? { ...photo, status: "error", error: error instanceof Error ? error.message : "Could not analyze this photo." } : photo,
        ),
      );
    }
  }

  function defaultView(): PhotoView {
    if (projectId === "siding") return "front";
    if (projectId === "gutters") return "gutter";
    if (projectId === "storm") return "damage";
    return "aerial";
  }

  function addFiles(files: FileList | File[]) {
    const images = Array.from(files).filter((file) => file.type.startsWith("image/") || /\.(jpe?g|png|webp|heic|heif)$/i.test(file.name));
    if (!images.length) return;
    const view = defaultView();
    const added: JobPhoto[] = images.slice(0, 12).map((file, index) => ({
      id: `${Date.now()}-${index}-${Math.random().toString(36).slice(2, 8)}`,
      name: file.name || `Job photo ${index + 1}`,
      url: URL.createObjectURL(file),
      view,
      status: "analyzing",
    }));
    setPhotos((current) => [...current, ...added]);
    for (const photo of added) void analyzePhoto(photo.id, photo.url, photo.view);
  }

  async function loadDemoPhoto() {
    const blob = await makeDemoPhoto();
    const file = new File([blob], "demo-job-photo.jpg", { type: "image/jpeg" });
    const view: PhotoView = "front";
    const photo: JobPhoto = {
      id: `demo-${Date.now()}`,
      name: "Demo job photo (front elevation)",
      url: URL.createObjectURL(file),
      view,
      status: "analyzing",
    };
    setPhotos((current) => [...current, photo]);
    void analyzePhoto(photo.id, photo.url, photo.view);
  }

  function removePhoto(id: string) {
    setPhotos((current) => {
      const target = current.find((photo) => photo.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return current.filter((photo) => photo.id !== id);
    });
  }

  function changePhotoView(id: string, view: PhotoView) {
    setPhotos((current) =>
      current.map((photo) =>
        photo.id === id && photo.estimate
          ? { ...photo, view, estimate: estimateFromPhoto(photo.estimate.features, view, reference, stories, pitch) }
          : { ...photo, view },
      ),
    );
  }

  // Re-estimate every analyzed photo when calibration, stories, or pitch change.
  useEffect(() => {
    setPhotos((current) =>
      current.map((photo) =>
        photo.estimate
          ? { ...photo, estimate: estimateFromPhoto(photo.estimate.features, photo.view, reference, stories, pitch) }
          : photo,
      ),
    );
  }, [reference, stories, pitch]);

  // Feed the photo-estimated square footage into the breakdown whenever analysis finishes or inputs change.
  const analyzedKey = photos.map((photo) => `${photo.id}:${photo.status}:${photo.view}:${photo.estimate?.roofSqFt ?? ""}:${photo.estimate?.wallSqFt ?? ""}`).join("|");
  useEffect(() => {
    const next = combinedPhotoArea(photos, projectId);
    setPhotoArea(next);
    if (next !== null) {
      applyArea(next, "photo");
    } else if (areaSource === "photo") {
      setArea(0);
      setAreaInput("");
      setAreaSource("manual");
    }
    if (!damageTouched) {
      const done = photos.filter((photo) => photo.status === "done" && photo.estimate);
      if (done.length) setDamage(suggestedDamage(done.map((photo) => (photo.estimate as PhotoEstimate).features)));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [analyzedKey, projectId]);

  useEffect(() => () => {
    for (const photo of photosRef.current) URL.revokeObjectURL(photo.url);
  }, []);

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    if (event.dataTransfer?.files?.length) addFiles(event.dataTransfer.files);
  }

  function handlePrint() {
    window.print();
  }

  function enterArea(value: string, multiplier = 1) {
    const parsed = Number(value) * multiplier;
    const next =
      value.trim() !== "" && Number.isFinite(parsed) && parsed > 0 && parsed <= MAX_AREA
        ? parsed
        : 0;
    setArea(next);
    setAreaInput(value.trim() === "" ? "" : String(parsed));
    setAreaSource("manual");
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

        <p className="claim-callout">Contractor Intelligence turns every roof into a claim-ready package. Upload jobsite photos, get instant square footage, and generate a clean, line-item estimate that separates storm damage from wear and tear, so adjusters see exactly what you see.</p>

        <div className="aerial-callout aerial-callout-estimate">
          <h3>Aerial Roof Imaging &amp; Overhead Satellite Measurement</h3>
          <p>Look up any property by address or GPS coordinates, view the overhead satellite image, and trace the roof edges to measure square footage — built right into Contractor Intelligence's Estimates tab. Use it alongside the jobsite photo calculator below to prepare your roof estimate.</p>
        </div>

        <div
          className={`ec-photo${dragging ? " is-dragging" : ""}`}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
        >
          <div className="ec-panel-head">
            <h3>Job Photo Upload &amp; AI Sq Ft Estimator</h3>
            <span>Photo-based estimate</span>
          </div>
          <p className="ec-photo-intro">
            Upload one or more jobsite photos of the roof, siding, or exterior. Photos are analyzed on your device to estimate
            total square footage, roofing squares, and waste factor, then feed the detailed job breakdown below.
          </p>
          <div className="ec-dropzone">
            <input
              ref={fileInput}
              id="ec-photo-input"
              className="ec-photo-input"
              type="file"
              accept="image/*"
              multiple
              capture="environment"
              onChange={(event) => {
                if (event.target.files) addFiles(event.target.files);
                event.target.value = "";
              }}
            />
            <div className="ec-dropzone-copy">
              <strong>Drag &amp; drop job photos here</strong>
              <span>or tap to use your iPhone camera or photo library</span>
            </div>
            <div className="ec-dropzone-actions">
              <button type="button" className="ec-photo-btn ec-photo-btn-primary" onClick={() => fileInput.current?.click()}>
                Upload Job Photo
              </button>
              <button type="button" className="ec-photo-btn" onClick={() => void loadDemoPhoto()}>
                Try Demo Photo
              </button>
            </div>
          </div>

          <div className="ec-photo-settings">
            <div className="ec-field">
              <label className="ec-label" htmlFor="ec-reference">Reference Scale Calibration</label>
              <select id="ec-reference" value={reference} onChange={(event) => setReference(event.target.value as ReferenceScale)}>
                {(Object.keys(REFERENCE_SCALES) as ReferenceScale[]).map((id) => (
                  <option key={id} value={id}>{REFERENCE_SCALES[id].label}</option>
                ))}
              </select>
            </div>
            <div className="ec-field">
              <label className="ec-label" htmlFor="ec-damage">Damage Severity</label>
              <select
                id="ec-damage"
                value={damage}
                onChange={(event) => {
                  setDamage(event.target.value as DamageSeverity);
                  setDamageTouched(true);
                }}
              >
                {(Object.keys(DAMAGE_LEVELS) as DamageSeverity[]).map((id) => (
                  <option key={id} value={id}>{DAMAGE_LEVELS[id].label}</option>
                ))}
              </select>
            </div>
            <p className="ec-help">Stories and roof pitch from Project Details are included in the photo estimate.</p>
          </div>

          {photos.length > 0 && (
            <ul className="ec-photo-list" aria-label="Uploaded job photos">
              {photos.map((photo) => (
                <li key={photo.id} className={`ec-photo-chip is-${photo.status}`}>
                  <img src={photo.url} alt={photo.name} />
                  <div className="ec-photo-chip-body">
                    <span className="ec-photo-name">{photo.name}</span>
                    <label className="ec-photo-view">
                      <span>Photo View</span>
                      <select value={photo.view} onChange={(event) => changePhotoView(photo.id, event.target.value as PhotoView)} aria-label={`Photo view for ${photo.name}`}>
                        {(Object.keys(PHOTO_VIEWS) as PhotoView[]).map((id) => (
                          <option key={id} value={id}>{PHOTO_VIEWS[id].label}</option>
                        ))}
                      </select>
                    </label>
                    <span className="ec-photo-status" data-testid="photo-status">
                      {photo.status === "analyzing"
                        ? "Analyzing Job Photos..."
                        : photo.status === "error"
                          ? photo.error
                          : `${num(areaForPhoto(photo.estimate as PhotoEstimate, projectId))} sq ft · ${photo.estimate?.confidence} confidence`}
                    </span>
                  </div>
                  <button type="button" className="ec-photo-remove" onClick={() => removePhoto(photo.id)} aria-label={`Remove ${photo.name}`}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}

          {analyzing && (
            <p className="ec-analyzing" role="status" aria-live="polite">
              <span className="ec-spinner" aria-hidden="true" /> Analyzing Job Photos...
            </p>
          )}

          {photoArea !== null && !analyzing && (
            <div className="ec-photo-results" data-testid="photo-results">
              <div className="ec-photo-metrics">
                <div>
                  <span>Estimated Total Sq Ft</span>
                  <strong data-testid="photo-sqft">{num(photoArea)}</strong>
                </div>
                {project.roof && (
                  <div>
                    <span>Roofing Squares</span>
                    <strong>{num(photoArea / 100)}</strong>
                  </div>
                )}
                <div>
                  <span>Waste Factor</span>
                  <strong>{wastePct}%</strong>
                </div>
                <div>
                  <span>Applied To Breakdown</span>
                  <strong>{areaSource === "photo" ? `${num(area)} sq ft` : `${num(area)} sq ft (manual)`}</strong>
                </div>
              </div>
              <div className="ec-tune" role="group" aria-label="Fine-tune estimated square footage">
                <span className="ec-label">Fine-tune estimate</span>
                <button type="button" onClick={() => applyArea(area * 0.9, "photo")}>-10%</button>
                <button type="button" onClick={() => applyArea(area - 100, "photo")}>-100 sq ft</button>
                <button type="button" onClick={() => applyArea(photoArea, "photo")}>Reset to photo</button>
                <button type="button" onClick={() => applyArea(area + 100, "photo")}>+100 sq ft</button>
                <button type="button" onClick={() => applyArea(area * 1.1, "photo")}>+10%</button>
              </div>
              <div className="ec-notes">
                <p className="ec-label">Photo Inspection &amp; Scope Notes</p>
                <ul>
                  {inspectionNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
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
                  min={0}
                  max={MAX_AREA}
                  step={50}
                  value={area}
                  aria-label="Area slider in square feet"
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
                <span>0 sq ft</span>
                <span>6,000 sq ft</span>
              </div>
              <p id="ec-area-help" className={!areaValid && areaInput.trim() !== "" && parsedArea !== 0 ? "ec-help ec-error" : "ec-help"}>
                {!areaValid && areaInput.trim() !== "" && parsedArea !== 0
                  ? "Enter an area greater than 0 and up to 6,000 sq ft. The estimate is $0 until corrected."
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
              {project.label} <span aria-hidden="true">·</span> {num(area)} sq ft
              {project.roof ? ` · ${num(area / 100)} roofing squares` : ""}
            </p>

            {area <= 0 && (
              <p className="ec-help" data-testid="estimate-empty-prompt">
                Enter roof details above to calculate live line-item pricing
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
                <span>Per Sq Ft Rate</span>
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
      return "Tear-Off & Dumpster Disposal";
    case "underlayment":
      return projects[projectId].underlaymentLabel;
    case "ventilation":
      return projects[projectId].ventilationLabel;
    case "permits":
      return "Permit & Inspection Package";
  }
}

function lineQty(label: string, area: number, waste: number, projectId: ProjectId) {
  if (label === "Primary Materials") {
    if (projectId === "gutters") return `${num((area / 12) * (1 + waste))} lin ft`;
    return `${num(area * (1 + waste))} sq ft`;
  }
  if (label.startsWith("Permits")) return area > 0 ? "1 job" : "0";
  return `${num(area)} sq ft`;
}

function lineRate(label: string, amount: number, area: number, waste: number, projectId: ProjectId) {
  if (label.startsWith("Permits")) return money(amount);
  if (label === "Primary Materials" && projectId === "gutters") {
    const qty = (area / 12) * (1 + waste);
    return `${money(qty > 0 ? amount / qty : 0)}/lin ft`;
  }
  const qty = label === "Primary Materials" ? area * (1 + waste) : area;
  return `${money(qty > 0 ? amount / qty : 0)}/sq ft`;
}
