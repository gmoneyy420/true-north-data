export type ConsumerPack = {
  id: string;
  name: string;
  price: string;
  cadence: string;
  badge: string;
  featured: boolean;
  summary: string;
  bullets: string[];
  buyLabel: string;
  checkout: string;
};

export const TRIGGER_PACKS: ConsumerPack[] = [
  {
    id: "5-region-weekly",
    name: "5-Region Weekly",
    price: "$9.99",
    cadence: "/ mo",
    badge: "5 regions · monthly",
    featured: false,
    summary:
      "Monthly subscription to weekly contractor trigger CSVs across 5 regions anywhere in the US. Includes 50 full previews and AI MCP Connector access.",
    bullets: [
      "50 full previews",
      "5 regions, refreshed every Monday · Aerial Roof Imaging & Overhead Satellite Measurement",
      "Stacked NOAA severe storms, winter weather, FEMA risk scores, and Census housing-age data · Ad-supported",
      "Cancel anytime",
    ],
    buyLabel: "Subscribe — $9.99/mo",
    checkout: "https://buy.stripe.com/dRm6oI3pEgdB1fKa5b0000J",
  },
  {
    id: "all-50-states-weekly",
    name: "All 50 States Weekly",
    price: "$19.99",
    cadence: "/ mo",
    badge: "All 50 US states · monthly",
    featured: true,
    summary:
      "Monthly subscription to weekly contractor trigger CSVs across all 50 US states — 33,642 US ZIP codes and 3,125 counties. Includes AI MCP Connector access.",
    bullets: [
      "100 full previews",
      "All 50 US states, refreshed every Monday · Aerial Roof Imaging & Overhead Satellite Measurement",
      "33,642 US ZIP codes and 3,125 counties · Ad-supported · Cancel anytime",
    ],
    buyLabel: "Subscribe — $19.99/mo",
    checkout: "https://buy.stripe.com/14AcN6d0e6D14rWgtz0000K",
  },
  {
    id: "enterprise-weekly",
    name: "Enterprise Weekly",
    price: "$39.99",
    cadence: "/ mo",
    badge: "Enterprise · all 50 US states · monthly",
    featured: false,
    summary:
      "Monthly subscription to all 50 US states nationwide feeds, with priority custom area pulls, multi-seat team and full API/MCP access, and GPS & aerial roof imaging flags.",
    bullets: [
      "Unlimited full previews · 100% ad-free · All 50 US states, refreshed every Monday",
      "Priority custom area pulls and multi-seat team access",
      "Full API/MCP access and Aerial Roof Imaging & Overhead Satellite Measurement",
    ],
    buyLabel: "Subscribe — $39.99/mo",
    checkout: "https://buy.stripe.com/fZufZi1hwbXlgaE7X30000L",
  },
];

export const CONSUMER_PACKS = [...TRIGGER_PACKS];
