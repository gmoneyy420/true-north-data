"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/packs";
import { copyText } from "@/lib/inquiryMailto";

const MCP_ENDPOINT = "https://tnds-connector.apps.grok.bot/mcp";
const MCP_PORTAL = "https://tnds-connector.apps.grok.bot";

const STEPS = [
  {
    kicker: "01 · Connect",
    title: "Add the MCP endpoint",
    copy: "Paste the True North Contractor Intelligence MCP endpoint into Grok Bot, Claude, Cursor, or ChatGPT as a custom connector.",
  },
  {
    kicker: "02 · Ask",
    title: "Ask in plain English",
    copy: "For example: “Give me 50 Minneapolis homes with aging roofs, damaged roofs flagged by GPS aerial imaging, hail hits, and open code violations.”",
  },
  {
    kicker: "03 · Unlock",
    title: "Full searches & CSV exports",
    copy: "A paid API key, issued only to paid subscribers, unlocks full searches and instant CSV exports.",
  },
] as const;

export function McpConnector() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  async function handleCopy() {
    const ok = await copyText(MCP_ENDPOINT);
    setCopyState(ok ? "copied" : "failed");
    window.setTimeout(() => setCopyState("idle"), 2500);
  }

  return (
    <section className="section tn-mcp" id="mcp-connector" aria-labelledby="tn-mcp-title">
      <div className="tn-mcp-panel">
        <div className="tn-mcp-head">
          <p className="eyebrow">Live AI Connector (MCP)</p>
          <h2 id="tn-mcp-title">Ask your AI assistant for nationwide contractor triggers.</h2>
          <p className="tn-lead">
            True North Contractor Intelligence offers an AI Connector (MCP) for Grok Bot, Claude, Cursor, and ChatGPT.
            Connect it once, then ask in plain English for aging roofs, GPS &amp; aerial roof imaging that detects bad, damaged, worn, or aging roofs, aging HVAC, code violations,
            long-tenure owners, tax-delinquent properties, and the rest of the nationwide trigger catalog.
          </p>
          <p className="tn-lead">Contractor Intelligence's exterior construction bidding and estimator tool is 100% free for everyone. In its Estimates tab, Aerial Roof Imaging &amp; Satellite Roofline Measurement provides roof geometry, square footage, and pitch for faster bids and a 0–100 opportunity score.</p>
          <ul className="tn-mcp-clients" aria-label="Supported AI assistants">
            <li>Grok Bot</li>
            <li>Claude</li>
            <li>Cursor</li>
            <li>ChatGPT</li>
          </ul>
        </div>

        <ol className="tn-mcp-steps">
          {STEPS.map((step) => (
            <li className="tn-mcp-step" key={step.kicker}>
              <p className="panel-kicker">{step.kicker}</p>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>

        <div className="tn-mcp-endpoint" id="tnds-mcp-endpoint" data-mcp-status="live">
          <span className="tn-mcp-endpoint-label">MCP endpoint</span>
          <span className="tn-mcp-status">
            <i aria-hidden="true" /> Live
          </span>
          <code className="tn-mcp-url">{MCP_ENDPOINT}</code>
          <button type="button" className="tn-mcp-copy" onClick={handleCopy} aria-live="polite">
            {copyState === "copied" ? "Copied!" : copyState === "failed" ? "Press and hold the URL to copy" : "Copy endpoint"}
          </button>
        </div>

        <div className="tn-mcp-actions">
          <a className="mp-btn mp-btn-primary" href={MCP_PORTAL} target="_blank" rel="noopener noreferrer">
            Open Connector Portal
          </a>
          <a
            className="mp-btn mp-btn-ghost"
            href={`mailto:${CONTACT_EMAIL}?subject=AI%20Connector%20API%20key`}
          >
            Request a paid API key
          </a>
          <a className="mp-btn mp-btn-ghost" href="#plans">
            Subscribe to Pro Edition — $9.99/mo
          </a>
        </div>
        <p className="tn-mcp-key-note">MCP API keys are issued only to paid subscribers. No key is shown or generated on this site.</p>
      </div>
    </section>
  );
}
