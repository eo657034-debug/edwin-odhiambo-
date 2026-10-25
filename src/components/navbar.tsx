"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Featured video", href: "/featured" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a className="nav-brand" href="/#home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">e.</span>
          <span>Edwin Odhiambo</span>
        </a>
        <div
          className={`nav-links${menuOpen ? " nav-links-open" : ""}`}
          id="primary-navigation"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            className="nav-contact"
            href="/#contact"
            onClick={() => setMenuOpen(false)}
          >
            Get in touch <ArrowUpRight size={15} />
          </a>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
    </header>
  );
}
