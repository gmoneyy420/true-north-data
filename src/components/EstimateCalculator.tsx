"use client";

import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { createPortal } from "react-dom";
import {
  BIDS_KEY, PROFILE_KEY, addDays, calculateTotals, compressLogo, csv, displayDate,
  downloadCsv, emptyJob, emptyProfile, formatNumber, formatRate, isRecord, lineTotal,
  newJob, parseProfile, preciseRate, safeNumber, uid, validNumber,
  type BidLine, type Job, type Profile,
} from "@/lib/contractorBid";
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

type SavedBid = {
  id: string;
  savedAt: string;
  projectId: ProjectId;
  area: number;
  areaInput: string;
  tier: Tier;
  pitch: PitchId;
  stories: StoriesId;
  addons: Record<AddonId, boolean>;
  marginInput: string;
  wasteInput: string | null;
  taxInput: string;
  depositInput: string;
  job: Job;
  manual: { lines: BidLine[]; key: string } | null;
  generatedSnapshot: BidLine[];
  customLines: BidLine[];
  termsOverride: string | null;
  profile: Profile;
  total: number;
};

function isBidLines(value: unknown): value is BidLine[] {
  return Array.isArray(value) && value.every((line) =>
    isRecord(line) &&
    ["id", "description", "qty", "unit", "rate"].every((key) => typeof line[key] === "string") &&
    (line.originalAmount === undefined || (typeof line.originalAmount === "number" && Number.isFinite(line.originalAmount))) &&
    (line.basis === undefined || typeof line.basis === "string") &&
    (line.details === undefined || (Array.isArray(line.details) && line.details.every((detail) =>
      isRecord(detail) && typeof detail.label === "string" && typeof detail.basis === "string" && typeof detail.amount === "number"))));
}

function isSavedBid(value: unknown): value is SavedBid {
  if (!isRecord(value)) return false;
  const addons = value.addons;
  const job = value.job;
  const manual = value.manual;
  return typeof value.id === "string" &&
    typeof value.projectId === "string" && Object.prototype.hasOwnProperty.call(projects, value.projectId) &&
    typeof value.area === "number" && Number.isFinite(value.area) &&
    [0, 1, 2].includes(value.tier as number) &&
    typeof value.pitch === "string" && Object.prototype.hasOwnProperty.call(pitches, value.pitch) &&
    typeof value.stories === "string" && Object.prototype.hasOwnProperty.call(storiesOptions, value.stories) &&
    isRecord(addons) && ["tearoff", "underlayment", "ventilation", "permits"].every((key) => typeof addons[key] === "boolean") &&
    ["areaInput", "marginInput", "taxInput", "depositInput"].every((key) => typeof value[key] === "string") &&
    (value.wasteInput === null || typeof value.wasteInput === "string") &&
    (value.termsOverride === null || typeof value.termsOverride === "string") &&
    isRecord(job) && Object.keys(emptyJob).every((key) => typeof job[key] === "string") &&
    (manual === null || (isRecord(manual) && isBidLines(manual.lines) && typeof manual.key === "string")) &&
    isBidLines(value.generatedSnapshot) && isBidLines(value.customLines) &&
    isRecord(value.profile) && typeof value.total === "number" && Number.isFinite(value.total);
}

export function EstimateCalculator() {
  const [projectId, setProjectId] = useState<ProjectId>("roof");
  const [area, setArea] = useState(0);
  const [areaInput, setAreaInput] = useState("");
  const [squaresInput, setSquaresInput] = useState<string | null>(null);
  const [tier, setTier] = useState<Tier>(0);
  const [pitch, setPitch] = useState<PitchId>("standard");
  const [stories, setStories] = useState<StoriesId>("1");
  const [marginInput, setMarginInput] = useState(String(DEFAULT_ESTIMATE_MARGIN));
  const [wasteInput, setWasteInput] = useState<string | null>(null);
  const [taxInput, setTaxInput] = useState("0");
  const [depositInput, setDepositInput] = useState("30");
  const [addons, setAddons] = useState<Record<AddonId, boolean>>({
    tearoff: true, underlayment: true, ventilation: true, permits: true,
  });
  const [profile, setProfile] = useState<Profile>({ ...emptyProfile });
  const [job, setJob] = useState<Job>({ ...emptyJob });
  const [manual, setManual] = useState<{ lines: BidLine[]; key: string } | null>(null);
  const [customLines, setCustomLines] = useState<BidLine[]>([]);
  const [termsOverride, setTermsOverride] = useState<string | null>(null);
  const [savedBids, setSavedBids] = useState<SavedBid[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [profileMessage, setProfileMessage] = useState("");
  const [mounted, setMounted] = useState(false);
  const [focusId, setFocusId] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | null>(null);
  const profileRef = useRef<Profile>({ ...emptyProfile });
  const logoRequest = useRef(0);

  useEffect(() => {
    setMounted(true);
    setJob(newJob());
    try {
      const storedProfile = window.localStorage.getItem(PROFILE_KEY);
      if (storedProfile) {
        const parsed = parseProfile(JSON.parse(storedProfile));
        profileRef.current = parsed;
        setProfile(parsed);
      }
    } catch {
      setProfileMessage("Could not read the saved company profile from this browser.");
    }
    try {
      const storedBids = window.localStorage.getItem(BIDS_KEY);
      if (storedBids) {
        const parsed: unknown = JSON.parse(storedBids);
        if (!Array.isArray(parsed)) throw new Error("Invalid saved bids");
        setSavedBids(parsed.filter(isSavedBid));
      }
    } catch {
      setMessage("Could not read saved bids from this browser.");
    }
    function syncStorage(event: StorageEvent) {
      try {
        if (event.key === BIDS_KEY) {
          const parsed: unknown = event.newValue ? JSON.parse(event.newValue) : [];
          if (Array.isArray(parsed)) setSavedBids(parsed.filter(isSavedBid));
        }
        if (event.key === PROFILE_KEY) {
          const parsed = event.newValue ? parseProfile(JSON.parse(event.newValue)) : { ...emptyProfile };
          profileRef.current = parsed;
          setProfile(parsed);
        }
      } catch {
        // Ignore unreadable updates from another tab.
      }
    }
    window.addEventListener("storage", syncStorage);
    return () => window.removeEventListener("storage", syncStorage);
  }, []);

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    if (!focusId) return;
    document.getElementById("bid-description-" + focusId)?.focus();
    setFocusId(null);
  }, [focusId]);

  const margin = safeNumber(marginInput, 100);
  const taxPct = safeNumber(taxInput, 100);
  const depositPct = safeNumber(depositInput, 100);
  const shownWaste = wasteInput ?? (projectId === "gutters" ? "0" : "10");
  const wastePct = safeNumber(shownWaste, 100);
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
      // Standalone gutter material rates include the 2026 installed-price baseline at 0% added waste.
      const materialRate = projectId === "gutters" ? Number((option.material * 1.1).toFixed(6)) : option.material;
      const laborAdjustment = 1 + pitches[pitch].factor + storiesOptions[stories].factor;
      const exterior: Line[] = [
        {
          label: "Primary Materials",
          basis: option.label + " · " + num(quantity) + " " + option.unit + " + " + wastePct + "% waste · " + money(materialRate) + "/" + option.unit,
          amount: cents(quantity * (1 + waste) * materialRate),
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


  const defaultLines = useMemo<BidLine[]>(() => estimate.lines.map((line) => {
    const lump = line.label.startsWith("Permits") || line.label === "Demolition & Disposal";
    const quantity = lineQuantity(line.label, area, waste, projectId);
    const qty = area <= 0 ? 0 : lump ? 1 : Number(quantity.qty.toFixed(4));
    return {
      id: "generated-" + line.label.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      description: line.label,
      qty: String(qty),
      unit: lump ? "job" : quantity.unit,
      rate: preciseRate(line.amount, qty),
      originalAmount: line.amount,
      basis: line.basis,
      details: line.details?.map(({ label, basis, amount }) => ({ label, basis, amount })),
    };
  }), [estimate.lines, area, waste, projectId]);

  const configKey = JSON.stringify({ projectId, area, tier, pitch, stories, addons, wastePct });
  const generatedLines = manual ? manual.lines : defaultLines;
  const lines = useMemo(() => [...generatedLines, ...customLines], [generatedLines, customLines]);
  const totals = useMemo(
    () => calculateTotals(lines, margin, taxPct, depositPct),
    [lines, margin, taxPct, depositPct],
  );

  const invalidLines = lines.some((line) =>
    !validNumber(line.qty) || !validNumber(line.rate) || line.description.trim() === "");
  const invalidPercentages =
    !validNumber(marginInput, 100) || !validNumber(shownWaste, 100) ||
    !validNumber(taxInput, 100) || !validNumber(depositInput, 100);
  const invalidDates = Boolean(job.bidDate && job.validUntil && job.validUntil < job.bidDate);
  const hasPrice = areaValid || customLines.length > 0;
  const badArea = areaInput.trim() !== "" && Number(areaInput) !== 0 && !areaValid;
  const canUse = hasPrice && lines.length > 0 && !invalidLines && !invalidPercentages && !invalidDates && !badArea;

  const measurement = projectId === "gutters"
    ? num(area / 12) + " linear ft"
    : num(area) + " sq ft" + (project.roof ? " (" + num(area / 100) + " roofing squares)" : "");

  const defaultTerms = useMemo(() => [
    "Scope of Work: " + project.label + " — " + measurement + ". Materials: " + project.tiers[tier] + ".",
    "Work includes the materials, labor, and services listed in this proposal, plus jobsite cleanup upon completion.",
    "Payment: " + depositPct + "% deposit upon acceptance; remaining balance of " + num(100 - depositPct) + "% due on completion.",
    "This proposal is valid until " + (job.validUntil ? displayDate(job.validUntil) : "the valid-until date shown above") + ".",
    "Additional work or concealed damage discovered after work begins requires a written change order approved by the client.",
    "Work will be scheduled after acceptance of this proposal and receipt of the deposit.",
  ].join("\n"), [project, measurement, tier, depositPct, job.validUntil]);
  const terms = termsOverride ?? defaultTerms;

  const text = useMemo(() => {
    const out = [
      profile.company || "CONTRACTOR PROPOSAL",
      ...[
        [profile.phone, profile.email].filter(Boolean).join(" | "),
        profile.address,
        profile.license ? "License #: " + profile.license : "",
      ].filter(Boolean),
      "DETAILED CONTRACTOR BID",
      "",
      "Bid #: " + job.bidNumber,
      "Bid Date: " + displayDate(job.bidDate),
      "Valid Until: " + displayDate(job.validUntil),
      "",
      "Customer: " + (job.customer || "—"),
      "Job Address: " + (job.address || "—"),
      ...[
        job.phone ? "Customer Phone: " + job.phone : "",
        job.email ? "Customer Email: " + job.email : "",
      ].filter(Boolean),
      "",
      "Project Type: " + project.label,
      measurement,
      "Material Tier: " + project.tiers[tier],
      "Roof Pitch / Job Complexity: " + pitches[pitch].label,
      "Stories: " + storiesOptions[stories].label,
      "Waste Factor: " + wastePct + "%",
      "",
      "ITEMIZED COSTS",
    ];
    for (const line of lines) {
      out.push(line.description + ": " + money(lineTotal(line)));
      out.push("  " + formatNumber(safeNumber(line.qty)) + " " + line.unit + " × " + formatRate(safeNumber(line.rate)) + (line.unit ? "/" + line.unit : ""));
    }
    out.push(
      "",
      "Direct Job Cost Subtotal: " + money(totals.subtotal),
      "Overhead & Profit (" + margin + "%): " + money(totals.overhead),
      "Subtotal Before Tax: " + money(totals.pretax),
      "Sales Tax (" + taxPct + "%): " + money(totals.tax),
      "Grand Total: " + money(totals.total),
      "Deposit Due (" + depositPct + "%): " + money(totals.deposit),
      "Balance on Completion: " + money(totals.balance),
      "",
      "SCOPE OF WORK / TERMS & CONDITIONS",
      terms,
      "",
      "Client Signature: ______________________________  Date: " + (job.clientSignDate ? displayDate(job.clientSignDate) : "______________"),
      "Contractor Signature: __________________________  Date: " + (job.contractorSignDate ? displayDate(job.contractorSignDate) : "______________"),
    );
    return out.join("\n");
  }, [profile, job, project, measurement, tier, pitch, stories, wastePct, lines, totals, margin, taxPct, depositPct, terms]);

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

  function updateProfile(patch: Partial<Profile>) {
    const next = { ...profileRef.current, ...patch };
    profileRef.current = next;
    setProfile(next);
    try {
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
      setProfileMessage("Company profile saved on this device.");
      return true;
    } catch {
      setProfileMessage("Could not save the company profile. Browser storage may be full or disabled.");
      return false;
    }
  }

  async function handleLogo(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const request = ++logoRequest.current;
    try {
      const logo = await compressLogo(file);
      if (request !== logoRequest.current) return;
      const previous = profileRef.current.logo;
      if (!updateProfile({ logo })) {
        const restored = { ...profileRef.current, logo: previous };
        profileRef.current = restored;
        setProfile(restored);
        setProfileMessage("Could not save this logo. Browser storage may be full or disabled.");
      }
    } catch (error) {
      setProfileMessage(error instanceof Error ? error.message : "Could not upload this logo.");
    }
  }

  function updateJob(key: keyof Job, value: string) {
    setJob((current) => {
      const next = { ...current, [key]: value };
      if (key === "bidDate" && value && (!current.validUntil || current.validUntil === addDays(current.bidDate, 30))) {
        next.validUntil = addDays(value, 30);
      }
      return next;
    });
  }

  function editLine(id: string, key: "description" | "qty" | "unit" | "rate", value: string) {
    const update = (line: BidLine): BidLine => {
      if (line.id !== id) return line;
      const next: BidLine = { ...line, [key]: value };
      if (key === "qty" || key === "rate") {
        delete next.originalAmount;
        delete next.basis;
        delete next.details;
      }
      return next;
    };
    if (customLines.some((line) => line.id === id)) {
      setCustomLines((current) => current.map(update));
    } else {
      setManual((current) => ({
        lines: (current?.lines ?? defaultLines).map(update),
        key: current?.key ?? configKey,
      }));
    }
  }

  function removeLine(id: string) {
    if (customLines.some((line) => line.id === id)) {
      setCustomLines((current) => current.filter((line) => line.id !== id));
    } else {
      setManual((current) => ({
        lines: (current?.lines ?? defaultLines).filter((line) => line.id !== id),
        key: current?.key ?? configKey,
      }));
    }
  }

  function addCustomLine() {
    const id = "custom-" + uid();
    setCustomLines((current) => [...current, {
      id, description: "Custom Line Item", qty: "1", unit: "job", rate: "0", custom: true,
    }]);
    setFocusId(id);
  }

  function resetLines() {
    setManual(null);
    setCustomLines([]);
    setMessage("Line items reset to the default pricing for this project.");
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
    setMarginInput(String(DEFAULT_ESTIMATE_MARGIN));
    setWasteInput(null);
    setManual(null);
    const roofProject = projects[next].roof;
    setAddons({
      tearoff: roofProject,
      underlayment: roofProject,
      ventilation: roofProject,
      permits: roofProject,
    });
    setCopyState("idle");
    if (manual) setMessage("Generated line items were reset for the new project type. Custom line items were kept.");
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

  function currentSavedBids(): SavedBid[] {
    const raw = window.localStorage.getItem(BIDS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error("Invalid saved bids");
    return parsed.filter(isSavedBid);
  }

  function persistBids(update: (current: SavedBid[]) => SavedBid[]): SavedBid[] | null {
    try {
      const next = update(currentSavedBids());
      window.localStorage.setItem(BIDS_KEY, JSON.stringify(next));
      setSavedBids(next);
      return next;
    } catch {
      setMessage("Could not save changes to bids. Browser storage may be full, disabled, or unreadable.");
      return null;
    }
  }

  function snapshot(id: string): SavedBid {
    return {
      id,
      savedAt: new Date().toISOString(),
      projectId, area, areaInput, tier, pitch, stories, addons,
      marginInput, wasteInput, taxInput, depositInput,
      job, manual, generatedSnapshot: generatedLines,
      customLines, termsOverride, profile,
      total: totals.total,
    };
  }

  function saveBid() {
    if (!canUse) return;
    const id = activeId ?? uid();
    const bid = snapshot(id);
    const next = persistBids((current) => [bid, ...current.filter((item) => item.id !== id)]);
    if (next) {
      setActiveId(id);
      setMessage("Saved bid " + (job.bidNumber || project.label) + " on this device.");
    }
  }

  function loadBid(bid: SavedBid) {
    setProjectId(bid.projectId);
    setArea(bid.area);
    setAreaInput(bid.areaInput);
    setSquaresInput(null);
    setTier(bid.tier);
    setPitch(bid.pitch);
    setStories(bid.stories);
    setAddons(bid.addons);
    setMarginInput(bid.marginInput);
    setWasteInput(bid.wasteInput);
    setTaxInput(bid.taxInput);
    setDepositInput(bid.depositInput);
    setJob({ ...emptyJob, ...bid.job });
    setManual(bid.manual);
    setCustomLines(bid.customLines);
    setTermsOverride(bid.termsOverride);
    setProfile(parseProfile(bid.profile));
    profileRef.current = parseProfile(bid.profile);
    logoRequest.current++;
    setActiveId(bid.id);
    setDeleteId(null);
    setMessage("Loaded bid " + (bid.job.bidNumber || projects[bid.projectId].label) + ".");
  }
  function duplicateBid(bid: SavedBid) {
    const copy: SavedBid = {
      ...bid,
      id: uid(),
      savedAt: new Date().toISOString(),
      job: {
        ...bid.job,
        bidNumber: newJob().bidNumber,
        clientSigner: bid.job.clientSigner,
        clientSignDate: "",
        contractorSignDate: "",
      },
      manual: bid.manual ? { ...bid.manual, lines: bid.manual.lines.map((line) => ({ ...line })) } : null,
      generatedSnapshot: bid.generatedSnapshot.map((line) => ({ ...line })),
      customLines: bid.customLines.map((line) => ({ ...line, id: "custom-" + uid() })),
    };
    const next = persistBids((current) => [copy, ...current]);
    if (next) {
      loadBid(copy);
      setMessage("Duplicated bid as " + copy.job.bidNumber + ". You are now editing the copy.");
    }
  }

  function deleteBid(id: string) {
    const next = persistBids((current) => current.filter((bid) => bid.id !== id));
    if (next) {
      if (activeId === id) setActiveId(null);
      setDeleteId(null);
      setMessage("Saved bid deleted. The current bid remains open in the editor.");
    }
  }

  function startNewBid() {
    setProjectId("roof");
    setArea(0);
    setAreaInput("");
    setSquaresInput(null);
    setTier(0);
    setPitch("standard");
    setStories("1");
    setMarginInput(String(DEFAULT_ESTIMATE_MARGIN));
    setWasteInput(null);
    setTaxInput("0");
    setDepositInput("30");
    setAddons({ tearoff: true, underlayment: true, ventilation: true, permits: true });
    setManual(null);
    setCustomLines([]);
    setTermsOverride(null);
    setJob(newJob());
    setActiveId(null);
    setDeleteId(null);
    try {
      const stored = window.localStorage.getItem(PROFILE_KEY);
      const currentProfile = stored ? parseProfile(JSON.parse(stored)) : { ...profileRef.current };
      profileRef.current = currentProfile;
      setProfile(currentProfile);
    } catch {
      // Keep the current profile if storage is unavailable.
    }
    setMessage("Started a new bid. Your company profile and saved bids are unchanged.");
  }

  function handleExport() {
    const rows: (string | number)[][] = [
      ["Contractor Proposal"],
      ["Company", profile.company],
      ["Company Phone", profile.phone],
      ["Company Email", profile.email],
      ["License #", profile.license],
      ["Business Address / Website", profile.address],
      ["Bid #", job.bidNumber],
      ["Bid Date", job.bidDate],
      ["Valid Until", job.validUntil],
      ["Customer", job.customer],
      ["Job Address", job.address],
      ["Customer Phone", job.phone],
      ["Customer Email", job.email],
      ["Project Type", project.label],
      ["Measurement", measurement],
      ["Material Tier", project.tiers[tier]],
      ["Waste %", String(wastePct)],
      [],
      ["Description", "Qty", "Unit", "Unit Rate", "Line Total"],
      ...lines.map((line) => [
        line.description, String(safeNumber(line.qty)), line.unit,
        String(safeNumber(line.rate)), lineTotal(line),
      ]),
      [],
      ["Direct Job Cost Subtotal", "", "", "", totals.subtotal],
      ["Overhead & Profit (" + margin + "%)", "", "", "", totals.overhead],
      ["Subtotal Before Tax", "", "", "", totals.pretax],
      ["Sales Tax (" + taxPct + "%)", "", "", "", totals.tax],
      ["Grand Total", "", "", "", totals.total],
      ["Deposit Due (" + depositPct + "%)", "", "", "", totals.deposit],
      ["Balance on Completion", "", "", "", totals.balance],
      [],
      ["Scope of Work / Terms & Conditions", terms],
      ["Client", job.clientSigner || job.customer, job.clientSignDate],
      ["Contractor", job.contractorSigner || profile.company, job.contractorSignDate],
    ];
    downloadCsv(csv(rows), job.bidNumber);
    setMessage("CSV exported.");
  }

  const summaryRows: [string, number][] = [
    ["Direct Job Cost Subtotal", totals.subtotal],
    ["Overhead & Profit (" + margin + "%)", totals.overhead],
    ["Subtotal Before Tax", totals.pretax],
    ["Sales Tax (" + taxPct + "%)", totals.tax],
  ];

  return (
    <section className="ec-section bid-builder" id="estimate-calculator" aria-labelledby="estimate-calculator-title">
      <div className="ec-bg" aria-hidden="true" />
      <div className="ec-inner">
        <EstimatorIntro />

        <div className="bid-two-col bid-top">
          <div className="ec-panel bid-panel" data-testid="company-profile">
            <div className="ec-panel-head">
              <h3>Contractor Company Profile</h3>
              <span>Saved on device</span>
            </div>
            <div className="bid-fields">
              {([
                ["company", "Company Name", "text", "organization"],
                ["license", "License #", "text", "off"],
                ["phone", "Phone", "tel", "tel"],
                ["email", "Email", "email", "email"],
              ] as const).map(([key, label, type, auto]) => (
                <div className="bid-field" key={key}>
                  <label htmlFor={"bid-company-" + key}>{label}</label>
                  <input id={"bid-company-" + key} type={type} autoComplete={auto} maxLength={200}
                    value={profile[key]} onChange={(event) => updateProfile({ [key]: event.target.value })} />
                </div>
              ))}
              <div className="bid-field bid-span">
                <label htmlFor="bid-company-address">Business Address / Website</label>
                <input id="bid-company-address" type="text" maxLength={300} value={profile.address}
                  placeholder="Street address, city, state ZIP or website"
                  onChange={(event) => updateProfile({ address: event.target.value })} />
              </div>
              <div className="bid-field bid-span">
                <label htmlFor="bid-company-logo">Company Logo (optional)</label>
                <div className="bid-logo-row">
                  {profile.logo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="bid-logo" src={profile.logo} alt="Company logo preview" />
                  )}
                  <input id="bid-company-logo" type="file" accept="image/png,image/jpeg,image/webp" onChange={handleLogo} />
                  {profile.logo && (
                    <button type="button" className="bid-btn bid-danger" onClick={() => {
                      logoRequest.current++;
                      updateProfile({ logo: "" });
                    }}>Remove Logo</button>
                  )}
                </div>
              </div>
            </div>
            <p className="ec-help" role="status">{profileMessage || "Your company profile is automatically saved in this browser for future bids."}</p>
          </div>

          <div className="ec-panel bid-panel" data-testid="customer-info">
            <div className="ec-panel-head">
              <h3>Customer &amp; Job Info</h3>
              <span>01 / Customer</span>
            </div>
            <div className="bid-fields">
              {([
                ["customer", "Customer Name", "text"],
                ["email", "Customer Email", "email"],
                ["address", "Job Address", "text"],
                ["phone", "Customer Phone", "tel"],
                ["bidNumber", "Bid #", "text"],
                ["bidDate", "Bid Date", "date"],
                ["validUntil", "Valid-Until Date", "date"],
              ] as const).map(([key, label, type]) => (
                <div className={"bid-field" + (key === "address" ? " bid-span" : "")} key={key}>
                  <label htmlFor={"bid-job-" + key}>{label}</label>
                  <input id={"bid-job-" + key} type={type} maxLength={300}
                    min={key === "validUntil" && job.bidDate ? job.bidDate : undefined}
                    value={job[key]} onChange={(event) => updateJob(key, event.target.value)} />
                </div>
              ))}
            </div>
            <p className="ec-help">Proposals are valid for 30 days by default.</p>
          </div>
        </div>

        <div className="ec-grid bid-project-grid">
          <div className="ec-panel ec-controls">
            <div className="ec-panel-head">
              <h3>Project Details</h3>
              <span>02 / Scope</span>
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
              <label className="ec-label" htmlFor="ec-waste">Waste %</label>
              <input id="ec-waste" type="number" inputMode="decimal" min={0} max={100} step="any"
                value={shownWaste} aria-invalid={!validNumber(shownWaste, 100)}
                aria-describedby="ec-waste-help"
                onChange={(event) => setWasteInput(event.target.value)} />
              <p className="ec-help" id="ec-waste-help">Added to primary materials. Default: 10% for roof and siding, 0% for gutters.</p>
            </div>
          </div>
        </div>

        <div className="ec-panel bid-panel bid-lines-panel" data-testid="bid-lines">
          <div className="ec-panel-head">
            <h3>Bid Line Items</h3>
            <span>03 / Edit bid</span>
          </div>
          <p className="ec-summary">
            {project.label} <span aria-hidden="true">·</span> {measurement} · {project.tiers[tier]}
          </p>
          {area <= 0 && (
            <p className="ec-help" data-testid="estimate-empty-prompt">
              Enter job details above to calculate live line-item pricing
            </p>
          )}
          <p className="ec-help">Edit any description, quantity, unit, or unit rate. Line totals are direct job costs before overhead and profit.</p>

          {manual && manual.key !== configKey && (
            <div className="bid-notice" role="status">
              Project details changed after you edited the line items. Your edited lines are preserved.
              <button type="button" className="bid-btn" onClick={() => setManual(null)}>Update Default Lines</button>
            </div>
          )}

          <div className="bid-line bid-line-header" aria-hidden="true">
            <span>Description</span><span>Qty</span><span>Unit</span><span>Unit Rate ($)</span><span>Line Total</span><span />
          </div>
          <div className="bid-line-list">
            {lines.map((line, index) => (
              <div className={"bid-line" + (line.custom ? " bid-line-custom" : "")} key={line.id} data-testid="bid-line">
                <div className="bid-field bid-description">
                  <label htmlFor={"bid-description-" + line.id}>Description</label>
                  <input id={"bid-description-" + line.id} type="text" maxLength={300}
                    aria-label={"Description for line " + (index + 1)}
                    aria-invalid={line.description.trim() === ""}
                    list={line.custom ? "bid-common-extras" : undefined}
                    value={line.description}
                    onChange={(event) => editLine(line.id, "description", event.target.value)} />
                  {line.basis && !line.details && <span className="ec-basis">{line.basis}</span>}
                  {line.details && (
                    <details className="bid-line-details">
                      <summary>View included costs</summary>
                      <ul className="ec-details">
                        {line.details.map((detail) => (
                          <li key={detail.label}>
                            <span><span className="ec-detail-name">{detail.label}</span><span className="ec-detail-basis">{detail.basis}</span></span>
                            <span className="ec-detail-amount">{money(detail.amount)}</span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
                <div className="bid-field">
                  <label htmlFor={"bid-qty-" + line.id}>Qty</label>
                  <input id={"bid-qty-" + line.id} type="number" inputMode="decimal" min={0} step="any"
                    aria-label={"Qty for line " + (index + 1)} aria-invalid={!validNumber(line.qty)}
                    value={line.qty} onChange={(event) => editLine(line.id, "qty", event.target.value)} />
                </div>
                <div className="bid-field">
                  <label htmlFor={"bid-unit-" + line.id}>Unit</label>
                  <input id={"bid-unit-" + line.id} type="text" maxLength={40}
                    aria-label={"Unit for line " + (index + 1)}
                    value={line.unit} onChange={(event) => editLine(line.id, "unit", event.target.value)} />
                </div>
                <div className="bid-field">
                  <label htmlFor={"bid-rate-" + line.id}>Unit Rate ($)</label>
                  <input id={"bid-rate-" + line.id} type="number" inputMode="decimal" min={0} step="any"
                    aria-label={"Unit Rate for line " + (index + 1)} aria-invalid={!validNumber(line.rate)}
                    value={line.rate} onChange={(event) => editLine(line.id, "rate", event.target.value)} />
                </div>
                <div className="bid-line-total">
                  <span>Line Total</span>
                  <strong data-testid="bid-line-total">{money(lineTotal(line))}</strong>
                </div>
                <button type="button" className="bid-btn bid-danger bid-delete-line"
                  aria-label={"Delete line " + (index + 1)} onClick={() => removeLine(line.id)}>Delete</button>
              </div>
            ))}
            {lines.length === 0 && <p className="ec-help">No line items. Add a custom line item or reset to default lines.</p>}
          </div>
          <datalist id="bid-common-extras">
            <option value="Steep / High Charge" />
            <option value="Extra Tear-Off Layer" />
            <option value="Dumpster Rental" />
            <option value="Permit Fee" />
            <option value="Chimney Flashing" />
            <option value="Decking Replacement" />
          </datalist>
          <div className="bid-actions">
            <button type="button" className="bid-btn bid-primary" onClick={addCustomLine}>+ Add Custom Line Item</button>
            <button type="button" className="bid-btn" onClick={resetLines}>Reset to Default Lines</button>
          </div>

          <div className="bid-pricing bid-two-col">
            <div>
              <h4 className="bid-subtitle">Pricing &amp; Payment Settings</h4>
              <div className="bid-fields">
                <div className="bid-field">
                  <label htmlFor="ec-margin">Overhead &amp; Profit %</label>
                  <input id="ec-margin" type="number" inputMode="decimal" min={0} max={100} step="any"
                    value={marginInput} aria-invalid={!validNumber(marginInput, 100)}
                    onChange={(event) => setMarginInput(event.target.value)} />
                </div>
                <div className="bid-field">
                  <label htmlFor="bid-tax">Sales Tax %</label>
                  <input id="bid-tax" type="number" inputMode="decimal" min={0} max={100} step="any"
                    value={taxInput} aria-invalid={!validNumber(taxInput, 100)}
                    onChange={(event) => setTaxInput(event.target.value)} />
                </div>
                <div className="bid-field">
                  <label htmlFor="bid-deposit">Deposit %</label>
                  <input id="bid-deposit" type="number" inputMode="decimal" min={0} max={100} step="any"
                    value={depositInput} aria-invalid={!validNumber(depositInput, 100)}
                    onChange={(event) => setDepositInput(event.target.value)} />
                </div>
              </div>
              <p className="ec-help">Overhead and profit are added to all line items, including custom items. Sales tax applies to the subtotal after overhead and profit. The deposit is a percentage of the grand total.</p>
              <div className={"ec-metrics" + (project.roof ? "" : " ec-metrics-two")}>
                <div>
                  <span>Low–High Market Range (±8%)</span>
                  <strong>{money(cents(totals.pretax * 0.92))} – {money(cents(totals.pretax * 1.08))}</strong>
                </div>
                <div>
                  <span>{projectId === "gutters" ? "Per Linear Ft Rate" : "Per Sq Ft Rate"}</span>
                  <strong>{money(area > 0 ? totals.pretax / area * (projectId === "gutters" ? 12 : 1) : 0)}</strong>
                </div>
                {project.roof && (
                  <div>
                    <span>Cost per Roofing Square</span>
                    <strong>{money(area > 0 ? totals.pretax / (area / 100) : 0)}</strong>
                  </div>
                )}
              </div>
            </div>
            <div className="bid-summary">
              <dl className="bid-totals">
                {summaryRows.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{money(value)}</dd></div>
                ))}
              </dl>
              <div className="ec-total">
                <span>Grand Total</span>
                <strong data-testid="estimate-total">{money(totals.total)}</strong>
              </div>
              <dl className="bid-totals bid-payments">
                <div><dt>Deposit Due ({depositPct}%)</dt><dd data-testid="bid-deposit-due">{money(totals.deposit)}</dd></div>
                <div><dt>Balance on Completion ({num(100 - depositPct)}%)</dt><dd data-testid="bid-balance">{money(totals.balance)}</dd></div>
              </dl>
              <p className="sr-only" aria-live="polite">Estimated total {money(totals.total)}</p>
            </div>
          </div>
        </div>

        <div className="ec-panel bid-panel bid-gap">
          <div className="ec-panel-head">
            <h3>Scope, Terms &amp; Signatures</h3>
            <span>04 / Proposal</span>
          </div>
          <div className="bid-field bid-terms">
            <label htmlFor="bid-terms">Scope of Work / Terms &amp; Conditions</label>
            <textarea id="bid-terms" rows={7} maxLength={6000} value={terms}
              onChange={(event) => setTermsOverride(event.target.value)} />
            {termsOverride !== null && (
              <div><button type="button" className="bid-btn" onClick={() => setTermsOverride(null)}>Reset Default Terms</button></div>
            )}
          </div>
          <div className="bid-two-col bid-signatures">
            <div className="bid-signature-card">
              <h4 className="bid-subtitle">Client Signature &amp; Date</h4>
              <div className="bid-fields">
                <div className="bid-field">
                  <label htmlFor="bid-client-signer">Client Printed Name</label>
                  <input id="bid-client-signer" type="text" maxLength={200} placeholder={job.customer || "Client name"}
                    value={job.clientSigner} onChange={(event) => updateJob("clientSigner", event.target.value)} />
                </div>
                <div className="bid-field">
                  <label htmlFor="bid-client-date">Client Signature Date</label>
                  <input id="bid-client-date" type="date" value={job.clientSignDate}
                    onChange={(event) => updateJob("clientSignDate", event.target.value)} />
                </div>
              </div>
            </div>
            <div className="bid-signature-card">
              <h4 className="bid-subtitle">Contractor Signature &amp; Date</h4>
              <div className="bid-fields">
                <div className="bid-field">
                  <label htmlFor="bid-contractor-signer">Contractor Printed Name</label>
                  <input id="bid-contractor-signer" type="text" maxLength={200} placeholder={profile.company || "Contractor name"}
                    value={job.contractorSigner} onChange={(event) => updateJob("contractorSigner", event.target.value)} />
                </div>
                <div className="bid-field">
                  <label htmlFor="bid-contractor-date">Contractor Signature Date</label>
                  <input id="bid-contractor-date" type="date" value={job.contractorSignDate}
                    onChange={(event) => updateJob("contractorSignDate", event.target.value)} />
                </div>
              </div>
            </div>
          </div>
          <p className="ec-help">The printed proposal includes signature and date lines for the client and contractor.</p>

          {(invalidLines || invalidPercentages || invalidDates) && (
            <p className="ec-help ec-error" role="alert">
              {invalidDates
                ? "The valid-until date must be on or after the bid date."
                : "Enter a description for every line item, non-negative quantities and rates, and percentages from 0 to 100."}
            </p>
          )}

          <div className="bid-actions bid-final-actions">
            <button type="button" className="bid-btn bid-primary" onClick={saveBid} disabled={!canUse}>Save Bid</button>
            <button type="button" className="bid-btn bid-primary ec-print-proposal" onClick={handlePrint} disabled={!canUse}>Print / Save PDF</button>
            <button type="button" className="bid-btn" onClick={handleCopy} disabled={!canUse}>
              <span aria-live="polite">{copyState === "copied" ? "Copied!" : "Copy Detailed Bid"}</span>
            </button>
            <button type="button" className="bid-btn" onClick={handleExport} disabled={!canUse}>Export CSV</button>
          </div>
          {copyState === "failed" && (
            <div className="ec-copy-fallback">
              <p role="alert">Could not copy automatically. Select and copy the bid below.</p>
              <textarea readOnly value={text} aria-label="Plain-text bid" onFocus={(event) => event.target.select()} />
            </div>
          )}
          <p className="ec-disclaimer">
            Default figures are planning estimates and can be customized to local supplier and labor rates.
            Review the proposal before sending it to your client.
          </p>
        </div>

        <div className="ec-panel bid-panel bid-gap" data-testid="saved-bids">
          <div className="ec-panel-head">
            <h3>Saved Bids ({savedBids.length})</h3>
            <button type="button" className="bid-btn" onClick={startNewBid}>+ New Bid</button>
          </div>
          <p className="ec-help" role="status" data-testid="bid-message">{message || "Saved bids are stored only in this browser. Save your current bid before loading another or starting a new one."}</p>
          {savedBids.length === 0 ? (
            <p className="ec-help bid-empty-saved">No saved bids yet. Complete a bid and select Save Bid.</p>
          ) : (
            <ul className="bid-saved-list">
              {savedBids.map((bid) => (
                <li key={bid.id} className={bid.id === activeId ? "is-active" : ""} data-testid="saved-bid">
                  <div className="bid-saved-info">
                    <strong>{bid.job.customer || projects[bid.projectId].label}</strong>
                    <span>{bid.job.bidNumber} · {projects[bid.projectId].label} · {displayDate(bid.job.bidDate)}</span>
                    {bid.job.address && <span>{bid.job.address}</span>}
                    <strong className="bid-saved-total">{money(bid.total)}</strong>
                  </div>
                  <div className="bid-actions">
                    {deleteId === bid.id ? (
                      <>
                        <button type="button" className="bid-btn bid-danger" onClick={() => deleteBid(bid.id)}>Confirm Delete</button>
                        <button type="button" className="bid-btn" onClick={() => setDeleteId(null)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button type="button" className="bid-btn" onClick={() => loadBid(bid)}>Load</button>
                        <button type="button" className="bid-btn" onClick={() => duplicateBid(bid)}>Duplicate</button>
                        <button type="button" className="bid-btn bid-danger" onClick={() => setDeleteId(bid.id)}>Delete</button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {mounted && createPortal(
        <div className="bid-print-root">
          <article className="bid-proposal">
            <header className="bid-proposal-header">
              <div className="bid-proposal-company">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {profile.logo && <img src={profile.logo} alt="" />}
                <div>
                  <h1>{profile.company || "Contractor Proposal"}</h1>
                  {(profile.phone || profile.email) && <p>{[profile.phone, profile.email].filter(Boolean).join("  |  ")}</p>}
                  {profile.address && <p>{profile.address}</p>}
                  {profile.license && <p>License #: {profile.license}</p>}
                </div>
              </div>
              <div className="bid-proposal-meta">
                <h2>PROPOSAL</h2>
                <p><strong>Bid #:</strong> {job.bidNumber || "—"}</p>
                <p><strong>Bid Date:</strong> {displayDate(job.bidDate)}</p>
                <p><strong>Valid Until:</strong> {displayDate(job.validUntil)}</p>
              </div>
            </header>
            <div className="bid-proposal-info">
              <div>
                <h3>Prepared For</h3>
                <p><strong>{job.customer || "—"}</strong></p>
                {job.address && <p>{job.address}</p>}
                {job.phone && <p>{job.phone}</p>}
                {job.email && <p>{job.email}</p>}
              </div>
              <div>
                <h3>Project</h3>
                <p><strong>{project.label}</strong></p>
                <p>{measurement}</p>
                <p>{project.tiers[tier]}</p>
                <p>{pitches[pitch].label} · {storiesOptions[stories].label} · {wastePct}% material waste</p>
              </div>
            </div>
            <table className="bid-proposal-table">
              <thead><tr><th>Description</th><th>Qty</th><th>Unit</th><th>Unit Rate</th><th>Line Total</th></tr></thead>
              <tbody>
                {lines.map((line) => (
                  <tr key={line.id}>
                    <td>
                      <strong>{line.description}</strong>
                      {line.details && line.details.length > 0 && (
                        <div className="bid-proposal-detail">{line.details.filter((d) => d.amount > 0).map((d) => d.label).join(", ")}</div>
                      )}
                    </td>
                    <td>{formatNumber(safeNumber(line.qty))}</td>
                    <td>{line.unit}</td>
                    <td>{formatRate(safeNumber(line.rate))}</td>
                    <td>{money(lineTotal(line))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="bid-proposal-summary">
              <dl>
                {summaryRows.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{money(value)}</dd></div>
                ))}
                <div className="bid-proposal-grand"><dt>Grand Total</dt><dd>{money(totals.total)}</dd></div>
                <div><dt>Deposit Due ({depositPct}%)</dt><dd>{money(totals.deposit)}</dd></div>
                <div><dt>Balance on Completion</dt><dd>{money(totals.balance)}</dd></div>
              </dl>
            </div>
            {terms.trim() && (
              <section className="bid-proposal-terms">
                <h3>Scope of Work / Terms &amp; Conditions</h3>
                <p>{terms}</p>
              </section>
            )}
            <section className="bid-proposal-signatures">
              <div>
                <div className="bid-proposal-signline">Client Signature</div>
                <p>{job.clientSigner || job.customer || "\u00a0"}</p>
                <div className="bid-proposal-date">Date: {job.clientSignDate ? displayDate(job.clientSignDate) : ""}</div>
              </div>
              <div>
                <div className="bid-proposal-signline">Contractor Signature</div>
                <p>{job.contractorSigner || profile.company || "\u00a0"}</p>
                <div className="bid-proposal-date">Date: {job.contractorSignDate ? displayDate(job.contractorSignDate) : ""}</div>
              </div>
            </section>
          </article>
        </div>,
        document.body,
      )}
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
