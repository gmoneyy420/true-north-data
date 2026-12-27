import type { Metadata } from "next";
import { QuoteRequestForm } from "@/components/QuoteRequestForm";

export const metadata: Metadata = {
  title: "True North Local Quote Match | Free Quote From a Vetted Local Pro",
  description:
    "Get 1 free quote from a vetted local pro in Wisconsin, Minnesota, or Iowa. Zero spam calls. Matched with one local contractor.",
  alternates: { canonical: "https://truenorthdata.pro/get-quotes/" },
  openGraph: {
    title: "True North Local Quote Match",
    description: "Get 1 Free Quote From a Vetted Local Pro — Zero Spam Calls.",
    url: "https://truenorthdata.pro/get-quotes/",
    siteName: "True North Local Quote Match",
  },
  twitter: {
    card: "summary",
    title: "True North Local Quote Match",
    description: "Get 1 Free Quote From a Vetted Local Pro — Zero Spam Calls.",
  },
};

export default function GetQuotesPage() {
  return (
    <div className="hq-page">
      <header className="hq-header">
        <p className="hq-brand">True North Local Quote Match</p>
        <p className="hq-brand-sub">Upper Midwest Homeowner Quote Match — Wisconsin, Minnesota &amp; Iowa</p>
      </header>
      <main className="hq-main">
        <section className="hq-hero">
          <p className="hq-kicker">For homeowners · WI · MN · IA</p>
          <h1>Get 1 Free Quote From a Vetted Local Pro — Zero Spam Calls.</h1>
          <ul className="hq-promises">
            <li>Matched with ONE local pro in your county — never sold to 10 contractors.</li>
            <li>100% free for homeowners with zero obligation.</li>
            <li>Local Wisconsin, Minnesota &amp; Iowa specialists.</li>
          </ul>
        </section>
        <QuoteRequestForm />
      </main>
      <footer className="hq-footer">
        <p>True North Local Quote Match · Wisconsin, Minnesota &amp; Iowa</p>
        <p>
          <a href="/privacy/">Privacy</a>
        </p>
      </footer>
    </div>
  );
}
