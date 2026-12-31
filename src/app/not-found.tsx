import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Contractor Intelligence",
  robots: { index: false, follow: true },
  alternates: {},
};

export default function NotFound() {
  return (
    <SiteShell>
      <section className="section">
        <h1>Page not found</h1>
        <p><a href="/">Return to Contractor Intelligence</a></p>
      </section>
    </SiteShell>
  );
}
