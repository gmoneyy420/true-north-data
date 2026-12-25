"use client";

import { useEffect, useState } from "react";


const links = [
  { href: "/#datasets", label: "Catalog" },
  { href: "/#brokers", label: "Brokers & OEM" },
  { href: "/#schema", label: "Schema" },
  { href: "/#custom", label: "Custom" },
  { href: "/#preview", label: "Preview" },
  { href: "/#coverage", label: "Counties" },
  { href: "/#contact", label: "Contact" },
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
          <img className="brand-mark" src="/images/true-north-emblem.png" alt="" width={202} height={439} />
          <span className="brand-copy">
            <span className="brand-name">True North</span>
            <span className="brand-sub">Data Services</span>
          </span>
        </a>
        <nav className="nav-desktop" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a className="btn btn-gold btn-compact" href="/#datasets">
            Explore Datasets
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
        <a className="btn btn-gold" href="/#datasets" onClick={() => setOpen(false)}>
          Explore Datasets
        </a>
      </div>
    </header>
  );
}
