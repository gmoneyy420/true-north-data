"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { PackId } from "@/lib/packs";
import { OrderModal } from "./OrderModal";

type OpenOrder = {
  packId: PackId;
  county?: string;
};

type PurchaseContextValue = {
  openOrder: (request: OpenOrder) => void;
};

const PurchaseContext = createContext<PurchaseContextValue | null>(null);

export function PurchaseProvider({
  counties,
  children,
}: {
  counties: string[];
  children: ReactNode;
}) {
  const [packId, setPackId] = useState<PackId | null>(null);
  const [county, setCounty] = useState("");

  const value = useMemo<PurchaseContextValue>(
    () => ({
      openOrder: (request) => {
        setCounty(request.county ?? "");
        setPackId(request.packId);
      },
    }),
    [],
  );

  return (
    <PurchaseContext.Provider value={value}>
      {children}
      <OrderModal
        packId={packId}
        counties={counties}
        initialCounty={county}
        onClose={() => {
          setPackId(null);
          setCounty("");
        }}
      />
    </PurchaseContext.Provider>
  );
}

export function usePurchase() {
  const context = useContext(PurchaseContext);
  if (!context) {
    throw new Error("usePurchase must be used within PurchaseProvider");
  }
  return context;
}
