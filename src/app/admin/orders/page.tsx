import type { Metadata } from "next";
import { AdminOrders } from "@/components/AdminOrders";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Orders | True North Data Services",
  robots: { index: false, follow: false },
};

export default function AdminOrdersPage() {
  return (
    <SiteShell>
      <AdminOrders />
    </SiteShell>
  );
}
