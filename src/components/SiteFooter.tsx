import { CONTACT_EMAIL } from "@/lib/packs";

export function SiteFooter() {
  return (
    <footer className="site-footer glass">
      <div className="footer-brand">
        <img className="footer-mark" src="/images/true-north-logo-white.png?v=20261230-logo2" alt="True North Contractor Intelligence" width={763} height={647} />
        <div>
          <p className="sr-only">True North Contractor Intelligence</p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </div>
      <nav className="footer-links" aria-label="Footer">
        <a href="/#lead-packs">Data feeds</a>
        <a href="/#skip-trace">Skip Tracing</a>
        <a href="/#mcp-connector">AI Connector (MCP)</a>
        <a href="/#trigger-lists">Pricing</a>
        <a href="/#contact">County waitlist</a>
        <a className="footer-quiet" href="/get-quotes/">Homeowner quotes</a>
        <a href="/terms">Terms</a>
        <a href="/privacy">Privacy</a>
        <a href="/refunds">Refunds</a>
        <a className="footer-opt-out" href="/#opt-out">Opt Out / Remove My Info</a>
      </nav>
    </footer>
  );
}
