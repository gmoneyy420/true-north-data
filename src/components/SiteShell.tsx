import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { FloatingAssistant } from "./FloatingAssistant";
import { SiteHeader } from "./SiteHeader";
import { SponsoredBanner } from "./SponsoredBanner";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="page" id="top">
        <div className="ambient" aria-hidden="true">
          <span className="orb orb-a" />
          <span className="orb orb-b" />
          <span className="orb orb-c" />
          <span className="orb orb-d" />
          <span className="grain" />
        </div>
        <div className="page-storm-bg" aria-hidden="true" />
        <SiteHeader />
        <main id="main">{children}</main>
        <SponsoredBanner />
        <SiteFooter />
        <FloatingAssistant />
      </div>
    </>
  );
}
