// Nationwide baseline: direct contractor costs, before the single overhead-and-profit adjustment.
export const DEFAULT_ESTIMATE_MARGIN = 20;

export type TradeId = "siding" | "gutters";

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
};
