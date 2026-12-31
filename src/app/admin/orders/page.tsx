import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { AdminOrders } from "@/components/AdminOrders";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = pageMetadata("/admin/orders/", "Private order administration for Contractor Intelligence.", false);

export default function AdminOrdersPage() {
  return (
    <SiteShell>
      <AdminOrders />
    </SiteShell>
  );
}
