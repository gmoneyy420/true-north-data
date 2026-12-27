import type { Metadata } from "next";
import { ThankYouContent } from "@/components/ThankYouContent";

export const metadata: Metadata = {
  title: "Thank you | True North Data Services",
  description: "Your request was received.",
};

export default function ThankYouPage() {
  return <ThankYouContent />;
}
