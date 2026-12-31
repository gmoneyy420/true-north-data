import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { ThankYouContent } from "@/components/ThankYouContent";

export const metadata: Metadata = pageMetadata("/thank-you/", "Confirmation of your Contractor Intelligence request or subscription.", false);

export default function ThankYouPage() {
  return <ThankYouContent />;
}
