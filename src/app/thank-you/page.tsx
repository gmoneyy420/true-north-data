import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { ThankYouContent } from "@/components/ThankYouContent";

export const metadata: Metadata = {
  title: "Thank you | True North Data Services",
  description: "Your True North Data Services order was received.",
};

export default function ThankYouPage() {
  return (
    <SiteShell>
      <ThankYouContent />
    </SiteShell>
  );
}
