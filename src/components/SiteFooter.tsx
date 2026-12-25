import { CONTACT_EMAIL } from "@/lib/packs";
import { NorthStarMark } from "./NorthStarMark";

export function SiteFooter() {
  return (
    <footer className="site-footer glass">
      <div className="footer-brand">
        <NorthStarMark className="footer-mark" />
        <div>
          <p>True North Data Services</p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </div>
      <nav className="footer-links" aria-label="Footer">
        <a href="/#datasets">Data catalog</a>
        <a href="/terms">Terms</a>
        <a href="/privacy">Privacy</a>
        <a href="/refunds">Refunds</a>
      </nav>
    </footer>
  );
}
