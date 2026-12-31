// Nationwide baseline: direct contractor costs, before the single overhead-and-profit adjustment.
export const DEFAULT_ESTIMATE_MARGIN = 20;

export type TradeId =
  | "roofing" | "siding" | "gutters" | "windows" | "decks"
  | "remodel" | "landscaping" | "custom";

export type WorkOption = {
  label: string;
  unit: string;
  material: number;
  labor: number;
  prep: number;
  disposal: number;
  permit: number;
  waste: number;
  whole?: boolean;
};

const w = (
  label: string, unit: string, material: number, labor: number, prep: number,
  disposal: number, permit: number, waste = 0, whole = false,
): WorkOption => ({ label, unit, material, labor, prep, disposal, permit, waste, whole });

export type Trade = {
  label: string;
  options: WorkOption[];
  extras?: { label: string; rate: number; unit: string }[];
};

export const TRADES: Record<TradeId, Trade> = {
  roofing: { label: "Roofing", options: [] },
  siding: {
    label: "Siding & Exteriors",
    options: [
      w("Vinyl siding", "sq ft", 2.8139, 2.638, 0.78, 175, 105, 10),
      w("Fiber cement / Hardie siding", "sq ft", 4.8364, 4.8364, 0.91, 245, 105, 10),
      w("LP SmartSide", "sq ft", 3.9571, 3.9571, 0.78, 210, 105, 10),
      w("Wood siding", "sq ft", 6.1554, 5.2761, 0.91, 210, 105, 10),
      w("Metal siding", "sq ft", 7.0348, 4.8364, 0.78, 210, 105, 10),
    ],
    extras: [{ label: "House wrap & flashing", rate: 1.1, unit: "sq ft" }, { label: "Trim & corner boards", rate: 1.5, unit: "sq ft" }],
  },
  gutters: {
    label: "Gutters & Drainage",
    options: [
      w("Seamless aluminum gutters", "linear ft", 3.432, 4.1184, 0.65, 70, 0, 10),
      w("Heavy-gauge gutters", "linear ft", 5.4911, 4.8048, 0.65, 70, 0, 10),
      w("Copper gutters", "linear ft", 17.1598, 10.2959, 0.98, 70, 0, 10),
      w("French drain / yard drainage", "linear ft", 8.2367, 12.3551, 3.25, 175, 70, 5),
    ],
    extras: [{ label: "Leaf guards", rate: 8, unit: "linear ft" }, { label: "Downspout extensions", rate: 2, unit: "linear ft" }],
  },
  windows: {
    label: "Windows & Doors",
    options: [
      w("Vinyl double-hung replacement windows", "units", 399.8077, 177.6923, 48.75, 105, 52.5, 0, true),
      w("Wood replacement windows", "units", 755.1923, 266.5385, 55.25, 105, 52.5, 0, true),
      w("Fiberglass replacement windows", "units", 977.3077, 284.3077, 55.25, 105, 52.5, 0, true),
      w("Entry doors", "units", 799.6154, 355.3846, 65, 87.5, 52.5, 0, true),
      w("Patio doors", "units", 1954.6154, 666.3462, 97.5, 122.5, 87.5, 0, true),
    ],
    extras: [{ label: "Interior & exterior trim", rate: 150, unit: "unit" }],
  },
  decks: {
    label: "Decks & Framing",
    options: [
      w("Pressure-treated wood deck", "sq ft", 11.6518, 13.3163, 1.95, 245, 140, 10),
      w("Composite / Trex deck", "sq ft", 22.7273, 16.6667, 1.95, 245, 140, 10),
      w("Wood structural framing", "sq ft", 9.9873, 11.6518, 1.3, 245, 175, 10),
      w("Deck railings", "linear ft", 45.7749, 29.1295, 1.95, 105, 70, 5),
      w("Deck stairs", "steps", 83.2272, 99.8726, 9.75, 105, 70, 5, true),
    ],
  },
  remodel: {
    label: "Kitchen & Bath Remodel",
    options: [
      w("Kitchen refresh", "sq ft", 26.6292, 23.3006, 3.25, 175, 0, 5),
      w("Kitchen mid-grade remodel", "sq ft", 79.8877, 59.9158, 9.75, 420, 210, 8),
      w("Kitchen full gut remodel", "sq ft", 166.4327, 119.8315, 19.5, 840, 560, 10),
      w("Bathroom refresh", "sq ft", 26.6292, 26.6292, 3.25, 140, 0, 5),
      w("Bathroom mid-grade remodel", "sq ft", 86.545, 73.2304, 13, 315, 210, 8),
      w("Bathroom full gut remodel", "sq ft", 166.4327, 146.4607, 22.75, 630, 490, 10),
    ],
  },
  landscaping: {
    label: "Fencing & Landscaping",
    options: [
      w("Wood fence", "linear ft", 14.3541, 11.1643, 1.95, 140, 52.5, 8),
      w("Vinyl fence", "linear ft", 22.3285, 11.9617, 1.95, 140, 52.5, 8),
      w("Chain-link fence", "linear ft", 7.9745, 7.9745, 1.62, 105, 52.5, 5),
      w("Grading & excavation", "sq ft", 0.3987, 1.1962, 0.33, 210, 70, 0),
      w("Pavers / hardscape", "sq ft", 6.3796, 7.9745, 1.95, 245, 70, 10),
      w("Landscaping & planting", "sq ft", 2.8211, 2.8211, 0.49, 105, 0, 5),
    ],
  },
  custom: {
    label: "General / Custom Construction",
    options: [w("Custom construction work", "units", 0, 0, 0, 0, 0)],
  },
};
