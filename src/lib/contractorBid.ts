export type Profile = {
  company: string;
  phone: string;
  email: string;
  license: string;
  address: string;
  logo: string;
};

export type Job = {
  customer: string;
  address: string;
  phone: string;
  email: string;
  bidNumber: string;
  bidDate: string;
  validUntil: string;
  clientSigner: string;
  clientSignDate: string;
  contractorSigner: string;
  contractorSignDate: string;
};

export type BidLine = {
  id: string;
  description: string;
  qty: string;
  unit: string;
  rate: string;
  // Preserve the original rounded amount until quantity or rate is edited.
  originalAmount?: number;
  basis?: string;
  details?: { label: string; basis: string; amount: number }[];
  custom?: boolean;
};

export const PROFILE_KEY = "tnds-contractor-profile-v1";
export const BIDS_KEY = "tnds-saved-contractor-bids-v1";

export const emptyProfile: Profile = { company: "", phone: "", email: "", license: "", address: "", logo: "" };
export const emptyJob: Job = {
  customer: "", address: "", phone: "", email: "", bidNumber: "", bidDate: "", validUntil: "",
  clientSigner: "", clientSignDate: "", contractorSigner: "", contractorSignDate: "",
};

export const roundMoney = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const formatMoney = (value: number) => currency.format(value);
export const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 }).format(value);
export const formatRate = (value: number) =>
  "$" + new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 8 }).format(value);

export function uid() {
  return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}

function localDate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function addDays(value: string, days: number) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return "";
  return localDate(new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]) + days, 12));
}

export function displayDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return value || "—";
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12)
    .toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export function newJob(): Job {
  const today = localDate(new Date());
  return {
    ...emptyJob,
    bidNumber: `BID-${today.replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    bidDate: today,
    validUntil: addDays(today, 30),
  };
}

export function validNumber(value: string, max = 10000000) {
  if (value.trim() === "") return false;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= max;
}

export function safeNumber(value: string, max = 10000000) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.min(n, max);
}

export function lineTotal(line: BidLine) {
  if (typeof line.originalAmount === "number") return line.originalAmount;
  return roundMoney(safeNumber(line.qty) * safeNumber(line.rate));
}

export function preciseRate(amount: number, qty: number) {
  if (qty <= 0) return "0";
  const raw = amount / qty;
  for (let decimals = 2; decimals <= 8; decimals++) {
    const rate = Number(raw.toFixed(decimals));
    if (roundMoney(rate * qty) === roundMoney(amount)) return String(rate);
  }
  return String(Number(raw.toFixed(8)));
}

export function calculateTotals(lines: BidLine[], margin: number, taxPct: number, depositPct: number) {
  const subtotal = roundMoney(lines.reduce((sum, line) => sum + lineTotal(line), 0));
  const overhead = roundMoney(subtotal * margin / 100);
  const pretax = roundMoney(subtotal + overhead);
  const tax = roundMoney(pretax * taxPct / 100);
  const total = roundMoney(pretax + tax);
  const deposit = roundMoney(total * depositPct / 100);
  const balance = roundMoney(total - deposit);
  return { subtotal, overhead, pretax, tax, total, deposit, balance };
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function safeLogo(value: unknown): string {
  return typeof value === "string" && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(value) ? value : "";
}

export function parseProfile(value: unknown): Profile {
  if (!isRecord(value)) return { ...emptyProfile };
  const result = { ...emptyProfile };
  for (const key of Object.keys(result) as (keyof Profile)[]) {
    if (typeof value[key] === "string") result[key] = value[key] as string;
  }
  result.logo = safeLogo(result.logo);
  return result;
}

export function csv(rows: (string | number)[][]) {
  return "\uFEFF" + rows.map((row) => row.map((cell) => {
    let value = typeof cell === "number" ? cell.toFixed(2) : cell;
    if (typeof cell === "string" && /^[\s]*[=+\-@]/.test(value)) value = "'" + value;
    return '"' + value.replace(/"/g, '""') + '"';
  }).join(",")).join("\r\n");
}

export function downloadCsv(content: string, bidNumber: string) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  const safe = bidNumber.replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "contractor";
  link.download = `${safe}-bid.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function compressLogo(file: File): Promise<string> {
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    throw new Error("Choose a PNG, JPG, or WebP image.");
  }
  if (file.size > 10 * 1024 * 1024) throw new Error("Choose an image smaller than 10 MB.");
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("This image could not be read. Choose another image."));
      image.src = url;
    });
    const scale = Math.min(1, 400 / img.naturalWidth, 200 / img.naturalHeight);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Logo upload is not available in this browser.");
    context.drawImage(img, 0, 0, canvas.width, canvas.height);
    let data = canvas.toDataURL("image/png");
    if (data.length > 100000) {
      const webp = canvas.toDataURL("image/webp", 0.82);
      if (webp.startsWith("data:image/webp")) data = webp;
    }
    if (data.length > 100000) {
      context.globalCompositeOperation = "destination-over";
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      data = canvas.toDataURL("image/jpeg", 0.8);
    }
    return data;
  } finally {
    URL.revokeObjectURL(url);
  }
}
