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

export const LEAD_PACKS: ConsumerPack[] = [
  {
    id: "single-pay-per-lead",
    name: "Pay-Per-Lead (1 Exclusive Homeowner Quote Lead)",
    price: "$39.99",
    cadence: "one-time",
    badge: "1 exclusive lead · $39.99",
    featured: false,
    summary:
      "One exclusive, opt-in homeowner quote lead in your service area across Wisconsin, Minnesota, or Iowa — never shared, no subscription.",
    bullets: [
      "Exclusive: the lead goes to one contractor only",
      "Consented name, phone, email, address/ZIP, and project scope",
      "One-time purchase — no subscription",
    ],
    buyLabel: "Buy 1 Lead — $39.99",
    checkout: "https://buy.stripe.com/5kQ28s5xMaTh0bGelr0000x",
  },
  {
    id: "starter-lead-pack",
    name: "Starter Lead Pack (5 Exclusive Homeowner Quote Leads)",
    price: "$199",
    cadence: "one-time",
    badge: "5 exclusive leads · $39.80/lead",
    featured: false,
    summary:
      "Five exclusive, consented homeowner quote requests for roofing, exteriors, HVAC, solar, or remodel in Wisconsin, Minnesota, or Iowa.",
    bullets: [
      "Exclusive: each lead goes to one contractor only",
      "Consented name, phone, email, address/ZIP, and project scope",
      "Delivered by email/CSV as homeowners submit requests in your chosen ZIPs or counties",
    ],
    buyLabel: "Buy Starter Pack — $199",
    checkout: "https://buy.stripe.com/6oUeVe6BQ7H53nS3GN0000q",
  },
  {
    id: "pro-lead-pack",
    name: "Pro Lead Pack (10 Exclusive Homeowner Quote Leads)",
    price: "$349",
    cadence: "one-time",
    badge: "10 exclusive leads · $34.90/lead",
    featured: true,
    summary:
      "Ten exclusive, consented homeowner quote requests with priority routing for your selected ZIPs or counties.",
    bullets: [
      "Priority routing ahead of standard packs",
      "Leads filtered to your selected ZIPs/counties and trade while your pack is active",
      "Same consented fields: name, phone, email, address/ZIP, project scope, timeline",
    ],
    buyLabel: "Buy Pro Pack — $349",
    checkout: "https://buy.stripe.com/4gM3cw9O2gdB8Ic9170000r",
  },
  {
    id: "lead-subscription",
    name: "Weekly Auto-Replenish Lead Subscription (5 Leads/Mo)",
    price: "$179",
    cadence: "/ mo",
    badge: "5 leads per month · $35.80/lead",
    featured: false,
    summary:
      "Five exclusive opted-in homeowner quote leads per month, replenished weekly as requests arrive in your service area.",
    bullets: [
      "Weekly delivery as consented requests arrive",
      "Roofing, exteriors, HVAC, solar, and remodel requests",
      "Cancel anytime",
    ],
    buyLabel: "Subscribe — $179/mo",
    checkout: "https://buy.stripe.com/9B6dRa4tIf9x0bGdhn0000s",
  },
];

export const TRIGGER_PACKS: ConsumerPack[] = [
  {
    id: "5-region-weekly",
    name: "5-Region Weekly",
    price: "$9.99",
    cadence: "/ mo",
    badge: "5 regions · monthly",
    featured: false,
    summary:
      "Monthly subscription to weekly contractor trigger CSVs across 5 regions anywhere in the US. Includes AI MCP Connector access.",
    bullets: [
      "5 regions, refreshed every Monday",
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
    badge: "All 50 states + DC · monthly",
    featured: true,
    summary:
      "Monthly subscription to weekly contractor trigger CSVs across all 50 states and DC — 33,642 US ZIP codes and 3,125 counties. Includes AI MCP Connector access.",
    bullets: [
      "100 full previews",
      "All 50 states + DC, refreshed every Monday",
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
    badge: "Enterprise · all 50 states + DC · monthly",
    featured: false,
    summary:
      "Monthly subscription to all 50 states + DC nationwide feeds, with priority custom area pulls, multi-seat team and full API/MCP access, and GPS & aerial roof imaging flags.",
    bullets: [
      "Unlimited full previews · 100% ad-free · All 50 states + DC, refreshed every Monday",
      "Priority custom area pulls and multi-seat team access",
      "Full API/MCP access and GPS & aerial roof imaging flags",
    ],
    buyLabel: "Subscribe — $39.99/mo",
    checkout: "https://buy.stripe.com/fZufZi1hwbXlgaE7X30000L",
  },
];

// The $39.99 single Pay-Per-Lead offer is not sold on the media-pack storefront.
export const CONSUMER_PACKS = [...LEAD_PACKS.filter((pack) => pack.id !== "single-pay-per-lead"), ...TRIGGER_PACKS];
