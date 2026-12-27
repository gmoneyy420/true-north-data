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
    id: "starter-lead-pack",
    name: "Starter Lead Pack (5 Exclusive Homeowner Quote Leads)",
    price: "$299",
    cadence: "one-time",
    badge: "5 exclusive leads · $59.80/lead",
    featured: false,
    summary:
      "Five exclusive, consented homeowner quote requests for roofing, exteriors, HVAC, solar, or remodel in Wisconsin, Minnesota, or Iowa.",
    bullets: [
      "Exclusive: each lead goes to one contractor only",
      "Consented name, phone, email, address/ZIP, and project scope",
      "Delivered by email/CSV as homeowners submit requests in your chosen ZIPs or counties",
    ],
    buyLabel: "Buy Starter Pack — $299",
    checkout: "https://buy.stripe.com/bJeaEY2lA3qP3nScdj0000k",
  },
  {
    id: "pro-lead-pack",
    name: "Pro Lead Pack (10 Exclusive Homeowner Quote Leads)",
    price: "$549",
    cadence: "one-time",
    badge: "10 exclusive leads · $54.90/lead",
    featured: true,
    summary:
      "Ten exclusive, consented homeowner quote requests with priority routing and a territory lock for your chosen ZIPs or counties.",
    bullets: [
      "Priority routing ahead of standard packs",
      "Territory lock: your ZIPs/counties are reserved for your trade while your pack is active",
      "Same consented fields: name, phone, email, address/ZIP, project scope, timeline",
    ],
    buyLabel: "Buy Pro Pack — $549",
    checkout: "https://buy.stripe.com/fZu00k8JY4uT5w04KR0000l",
  },
  {
    id: "lead-subscription",
    name: "Weekly Auto-Replenish Lead Subscription (5 Leads/Mo)",
    price: "$279",
    cadence: "/ mo",
    badge: "5 leads per month",
    featured: false,
    summary:
      "Five exclusive opted-in homeowner quote leads per month, replenished weekly as requests arrive in your service area.",
    bullets: [
      "Weekly delivery as consented requests arrive",
      "Roofing, exteriors, HVAC, solar, and remodel requests",
      "Cancel anytime",
    ],
    buyLabel: "Subscribe — $279/mo",
    checkout: "https://buy.stripe.com/dRm7sM0ds7H58Ic1yF0000m",
  },
];

export const TRIGGER_PACKS: ConsumerPack[] = [
  {
    id: "trigger-single-metro",
    name: "Residential Permits & Recent Homebuyers — Single Metro (Weekly)",
    price: "$79",
    cadence: "/ mo",
    badge: "Single metro · weekly",
    featured: false,
    summary:
      "A weekly CSV of verified residential permit and property signals for one metro in the current coverage area.",
    bullets: [
      "Choose one: Eau Claire County WI permits, Eau Claire–Chippewa WI recent homebuyers, or Minneapolis MN residential permits",
      "Trade category, site address, dates, and owner/applicant fields where the source provides them",
      "Cancel anytime",
    ],
    buyLabel: "Subscribe — $79/mo",
    checkout: "https://buy.stripe.com/eVq5kEe4i3qP6A4dhn0000n",
  },
  {
    id: "trigger-upper-midwest",
    name: "Upper Midwest Homeowner Intent Feed — WI + MN + IA (Weekly)",
    price: "$149",
    cadence: "/ mo",
    badge: "Full feed · weekly",
    featured: true,
    summary:
      "The full weekly homeowner intent feed across every covered area, combining residential permits and recent homebuyer signals.",
    bullets: [
      "43,573 residential permits: 42,643 Minneapolis MN + 930 Eau Claire County WI",
      "534 recent homebuyer (new mover) sales in Eau Claire and Chippewa Counties WI",
      "Iowa residential coverage is added to this feed as it is built",
      "Cancel anytime",
    ],
    buyLabel: "Subscribe — $149/mo",
    checkout: "https://buy.stripe.com/6oU28saS61iHaQk7X30000o",
  },
  {
    id: "trigger-30day-snapshot",
    name: "30-Day Residential Permits & New Movers Snapshot",
    price: "$89",
    cadence: "one-time",
    badge: "One-time snapshot",
    featured: false,
    summary:
      "A one-time CSV of the latest residential permits and recent homebuyers in the current coverage area.",
    bullets: [
      "Latest residential permits for Minneapolis MN and Eau Claire County WI",
      "Recent homebuyer (new mover) sales for Eau Claire and Chippewa Counties WI",
      "No subscription",
    ],
    buyLabel: "Buy Snapshot — $89",
    checkout: "https://buy.stripe.com/cNi00k0ds2mL3nS2CJ0000p",
  },
];

export const CONSUMER_PACKS = [...LEAD_PACKS, ...TRIGGER_PACKS];
