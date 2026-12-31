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
    "id": "pro-edition",
    "name": "Pro Edition",
    "price": "$9.99",
    "cadence": "/ mo",
    "badge": "All 50 States · monthly",
    "featured": true,
    "summary": "Unlocks everything across All 50 States — full property trigger feeds, weekly CSVs, bid tools, and AI/MCP connector access. Supported by paid ads.",
    "bullets": [
      "Full property trigger feeds across All 50 States",
      "Weekly CSVs and aerial roof imaging",
      "Bid tools and AI/MCP connector access",
      "Supported by paid ads · Cancel anytime"
    ],
    "buyLabel": "Subscribe — $9.99/mo",
    "checkout": "https://buy.stripe.com/dRm6oI3pEgdB1fKa5b0000J"
  }
];

export const CONSUMER_PACKS = [...TRIGGER_PACKS];
