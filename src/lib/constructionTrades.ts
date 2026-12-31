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
      w("Vinyl siding", "sq ft", 3.2, 3, 1.2, 250, 150, 10),
      w("Fiber cement / Hardie siding", "sq ft", 5.5, 5.5, 1.4, 350, 150, 10),
      w("LP SmartSide", "sq ft", 4.5, 4.5, 1.2, 300, 150, 10),
      w("Wood siding", "sq ft", 7, 6, 1.4, 300, 150, 10),
      w("Metal siding", "sq ft", 8, 5.5, 1.2, 300, 150, 10),
    ],
    extras: [{ label: "House wrap & flashing", rate: 1.1, unit: "sq ft" }, { label: "Trim & corner boards", rate: 1.5, unit: "sq ft" }],
  },
  gutters: {
    label: "Gutters & Drainage",
    options: [
      w("Seamless aluminum gutters", "linear ft", 5, 6, 1, 100, 0, 10),
      w("Heavy-gauge gutters", "linear ft", 8, 7, 1, 100, 0, 10),
      w("Copper gutters", "linear ft", 25, 15, 1.5, 100, 0, 10),
      w("French drain / yard drainage", "linear ft", 12, 18, 5, 250, 100, 5),
    ],
    extras: [{ label: "Leaf guards", rate: 8, unit: "linear ft" }, { label: "Downspout extensions", rate: 2, unit: "linear ft" }],
  },
  windows: {
    label: "Windows & Doors",
    options: [
      w("Vinyl replacement windows", "units", 450, 200, 75, 150, 75, 0, true),
      w("Wood replacement windows", "units", 850, 300, 85, 150, 75, 0, true),
      w("Fiberglass replacement windows", "units", 1100, 320, 85, 150, 75, 0, true),
      w("Entry doors", "units", 900, 400, 100, 125, 75, 0, true),
      w("Patio doors", "units", 2200, 750, 150, 175, 125, 0, true),
    ],
    extras: [{ label: "Interior & exterior trim", rate: 150, unit: "unit" }],
  },
  decks: {
    label: "Decks & Framing",
    options: [
      w("Pressure-treated wood deck", "sq ft", 14, 16, 3, 350, 200, 10),
      w("Composite / Trex deck", "sq ft", 30, 22, 3, 350, 200, 10),
      w("Wood structural framing", "sq ft", 12, 14, 2, 350, 250, 10),
      w("Deck railings", "linear ft", 55, 35, 3, 150, 100, 5),
      w("Deck stairs", "steps", 100, 120, 15, 150, 100, 5, true),
    ],
  },
  remodel: {
    label: "Kitchen & Bath Remodel",
    options: [
      w("Kitchen refresh", "sq ft", 40, 35, 5, 250, 0, 5),
      w("Kitchen mid-grade remodel", "sq ft", 120, 90, 15, 600, 300, 8),
      w("Kitchen full gut remodel", "sq ft", 250, 180, 30, 1200, 800, 10),
      w("Bathroom refresh", "sq ft", 40, 40, 5, 200, 0, 5),
      w("Bathroom mid-grade remodel", "sq ft", 130, 110, 20, 450, 300, 8),
      w("Bathroom full gut remodel", "sq ft", 250, 220, 35, 900, 700, 10),
    ],
  },
  landscaping: {
    label: "Fencing & Landscaping",
    options: [
      w("Wood fence", "linear ft", 18, 14, 3, 200, 75, 8),
      w("Vinyl fence", "linear ft", 28, 15, 3, 200, 75, 8),
      w("Chain-link fence", "linear ft", 10, 10, 2.5, 150, 75, 5),
      w("Grading & excavation", "sq ft", .5, 1.5, .5, 300, 100),
      w("Pavers / hardscape", "sq ft", 8, 10, 3, 350, 100, 10),
      w("Landscaping & planting", "sq ft", 3, 3, .75, 150, 0, 5),
    ],
  },
  custom: {
    label: "General / Custom Construction",
    options: [w("Custom construction work", "units", 0, 0, 0, 0, 0)],
  },
};
