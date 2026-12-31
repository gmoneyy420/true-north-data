"use client";

import { useEffect, useState } from "react";


const links = [
  { href: "/#lead-packs", label: "Data Feeds" },
  { href: "/#trigger-map", label: "Trigger Map" },
  { href: "/#mcp-connector", label: "AI Connector" },
  { href: "/#trigger-lists", label: "Weekly Plans" },
  { href: "/#estimate-calculator", label: "Estimate Calculator" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="nav-shell">
        <a className="brand" href="/" onClick={() => setOpen(false)}>
          <img
            className="brand-logo"
            src="/images/true-north-logo-horizontal.png?v=20261230-logo2"
            alt="True North Data Services"
            width={849}
            height={216}
          />
        </a>
        <nav className="nav-desktop" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a className="btn btn-gold btn-compact" href="/#plans">
            View Plans
          </a>
        </nav>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span />
          <span />
        </button>
      </div>
      <div id="mobile-nav" className={`nav-mobile${open ? " is-open" : ""}`} hidden={!open}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a className="btn btn-gold" href="/#plans" onClick={() => setOpen(false)}>
          View Plans
        </a>
      </div>
    </header>
  );
}
