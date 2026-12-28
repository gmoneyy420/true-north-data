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
      "Ten exclusive, consented homeowner quote requests with priority routing and a territory lock for your chosen ZIPs or counties.",
    bullets: [
      "Priority routing ahead of standard packs",
      "Territory lock: your ZIPs/counties are reserved for your trade while your pack is active",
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
    id: "trigger-single-metro",
    name: "Residential Permits & Recent Homebuyers — Single Metro (Weekly)",
    price: "$39",
    cadence: "/ mo",
    badge: "Single metro · weekly",
    featured: false,
    summary:
      "A weekly CSV of verified residential permit and property signals for one metro in the current coverage area, now including the new Upper Midwest triggers for that metro: Aging-Roof, Aging HVAC & Water Heater, City Code Violations & Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale & Estate Transfers, and Commercial New-Business & Occupancy Permits, including the Milwaukee WI, Madison / Dane County WI, and Cedar Rapids IA expansions. Includes AI MCP Connector access.",
    bullets: [
      "Choose one: Eau Claire County WI permits, Eau Claire–Chippewa WI recent homebuyers, or Minneapolis MN residential permits",
      "Trade category, site address, dates, and owner/applicant fields where the source provides them",
      "Cancel anytime",
    ],
    buyLabel: "Subscribe — $39/mo",
    checkout: "https://buy.stripe.com/3cI28s8JYaTh8Ic5OV0000y",
  },
  {
    id: "trigger-upper-midwest",
    name: "Upper Midwest Homeowner Intent Feed — WI + MN + IA (Weekly)",
    price: "$89",
    cadence: "/ mo",
    badge: "Full feed · weekly",
    featured: true,
    summary:
      "The full weekly homeowner intent feed across every covered area, combining residential permits and recent homebuyer signals with the new Upper Midwest triggers: Aging-Roof, Aging HVAC & Water Heater, City Code Violations & Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale & Estate Transfers, and Commercial New-Business & Occupancy Permits, plus the Milwaukee WI, Madison / Dane County WI, and Cedar Rapids IA expansions. Includes AI MCP Connector access.",
    bullets: [
      "43,126 residential permits: 42,196 Minneapolis MN + 930 Eau Claire County WI",
      "529 recent homebuyer (new mover) sales in Eau Claire and Chippewa Counties WI",
      "Iowa residential coverage is added to this feed as it is built",
      "Cancel anytime",
    ],
    buyLabel: "Subscribe — $89/mo",
    checkout: "https://buy.stripe.com/dRmbJ27FU9Pd6A4a5b0000A",
  },
  {
    id: "trigger-30day-snapshot",
    name: "30-Day Residential Permits & New Movers Snapshot",
    price: "$49",
    cadence: "one-time",
    badge: "One-time snapshot",
    featured: false,
    summary:
      "A one-time CSV of the latest residential permits and recent homebuyers in the current coverage area, now covering the new Upper Midwest triggers: Aging-Roof, Aging HVAC & Water Heater, City Code Violations & Citations, Long-Tenure 20+ Years, Tax-Delinquent, Foreclosure/Sheriff Sale & Estate Transfers, and Commercial New-Business & Occupancy Permits, including the Milwaukee WI, Madison / Dane County WI, and Cedar Rapids IA expansions.",
    bullets: [
      "Latest residential permits for Minneapolis MN and Eau Claire County WI",
      "Recent homebuyer (new mover) sales for Eau Claire and Chippewa Counties WI",
      "No subscription",
    ],
    buyLabel: "Buy Snapshot — $49",
    checkout: "https://buy.stripe.com/5kQbJ2gcqd1pcYs6SZ0000v",
  },
];

// The $39.99 single Pay-Per-Lead offer is not sold on the media-pack storefront.
export const CONSUMER_PACKS = [...LEAD_PACKS.filter((pack) => pack.id !== "single-pay-per-lead"), ...TRIGGER_PACKS];
