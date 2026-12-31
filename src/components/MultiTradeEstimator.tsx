"use client";

import { useState } from "react";
import { EstimateCalculator } from "@/components/EstimateCalculator";
import { ConstructionTradeCalculator, TradeSelector } from "@/components/ConstructionTradeCalculator";
import { EstimatorIntro } from "@/components/EstimatorIntro";
import type { TradeId } from "@/lib/constructionTrades";

export function MultiTradeEstimator() {
  const [trade, setTrade] = useState<TradeId>("roofing");
  const selector = <TradeSelector value={trade} onChange={setTrade} />;
  if (trade === "roofing") return <EstimateCalculator key="roofing" tradeSelector={selector} />;
  return <ConstructionTradeCalculator key={trade} trade={trade} selector={selector} intro={<EstimatorIntro />} />;
}
