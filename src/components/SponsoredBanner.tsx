"use client";

import { useEffect } from "react";

type SponsoredBannerProps = {
  id: "tnds-ad-slot-mid" | "tnds-ad-slot-footer";
};

export function SponsoredBanner({ id }: SponsoredBannerProps) {
  useEffect(() => {
    // Sponsored slot: replace the contents of [data-tnds-ad-content] with a
    // Google AdSense unit or a direct sponsor banner image when available.
    if (id !== "tnds-ad-slot-mid") return;

    // Keep the floating assistant from covering either sponsored banner.
    let frame = 0;
    const toggle = () => document.querySelector<HTMLButtonElement>(".tna-toggle");

    const update = () => {
      frame = 0;
      const button = toggle();
      if (!button) return;
      const a = button.getBoundingClientRect();
      const overlaps = Array.from(document.querySelectorAll<HTMLElement>(".tnds-ad-banner")).some((banner) => {
        const b = banner.getBoundingClientRect();
        return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
      });
      button.classList.toggle(
        "tnds-ad-assistant-hidden",
        overlaps && button.getAttribute("aria-expanded") !== "true",
      );
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    const button = toggle();
    const mutations = new MutationObserver(schedule);
    if (button) mutations.observe(button, { attributes: true, attributeFilter: ["aria-expanded"] });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      mutations.disconnect();
      toggle()?.classList.remove("tnds-ad-assistant-hidden");
    };
  }, [id]);

  return (
    <aside className="tnds-ad-banner" id={id} aria-label="Sponsored advertising" data-ad-placement={id === "tnds-ad-slot-mid" ? "mid" : "footer"}>
      {/* Ad placement: Google AdSense <ins class="adsbygoogle"> or direct sponsor image */}
      <div className="tnds-ad-content" id={id + "-content"} data-tnds-ad-content="">
        <div className="tnds-ad-copy">
          <p className="tnds-ad-label">SPONSORED · ADVERTISING</p>
          <p className="tnds-ad-text">Roofing, exterior &amp; construction supplier slot — ready for AdSense or a direct sponsor.</p>
        </div>
        <div className="tnds-ad-actions">
          <a className="tnds-ad-sponsor" href="mailto:sales@truenorthdata.pro?subject=Sponsored%20Banner%20Inquiry%20-%20Contractor%20Intelligence">
            Sponsor This Slot
          </a>
          <a className="tnds-ad-upgrade" href="https://buy.stripe.com/dRm6oI3pEgdB1fKa5b0000J">
            Unlock Everything — Pro Edition ($9.99/mo)
          </a>
        </div>
      </div>
    </aside>
  );
}
