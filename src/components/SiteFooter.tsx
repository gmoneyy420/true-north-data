import { CONTACT_EMAIL } from "@/lib/packs";

export function SiteFooter() {
  return (
    <footer className="site-footer glass">
      <div className="footer-brand">
        <img className="footer-mark" src="/images/true-north-logo-white.png" alt="True North Data Services" width={763} height={647} />
        <div>
          <p className="sr-only">True North Data Services</p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </div>
      <nav className="footer-links" aria-label="Footer">
        <a href="/#lead-packs">Data feeds</a>
        <a href="/#mcp-connector">AI Connector (MCP)</a>
        <a href="/#trigger-datasets">Trigger datasets</a>
        <a href="/#trigger-lists">Weekly plans</a>
        <a href="/#commercial">Commercial add-ons</a>
        <a href="/#contact">County waitlist</a>
        <a className="footer-quiet" href="/get-quotes/">Homeowner quotes</a>
        <a href="/terms">Terms</a>
        <a href="/privacy">Privacy</a>
        <a href="/refunds">Refunds</a>
      </nav>
    </footer>
  );
}
