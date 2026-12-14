"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/portfolio";

const links = [
  { label: "Work", href: "/#work", index: "01" },
  { label: "About", href: "/#studio", index: "02" },
  { label: "Film", href: "/featured", index: "03" },
  { label: "Capabilities", href: "/#capabilities", index: "04" },
  { label: "Contact", href: "/#contact", index: "05" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}
      >
        <div className="shell nav">
          <Link className="brand" href="/#home" onClick={() => setOpen(false)}>
            <span className="brand-mark">e.</span>
            <span className="brand-name">
              Edwin Odhiambo
              <small>Full Stack Developer · Nairobi</small>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {links.slice(0, 4).map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            <Link className="nav-cta" href="/#contact">
              Start a project <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </nav>

          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <nav
        className={`mobile-nav${open ? " is-open" : ""}`}
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
          >
            <span>{link.index}</span>
            {link.label}
          </Link>
        ))}
        <div className="mobile-nav-foot">
          <a
            href={`mailto:${siteConfig.email}`}
            tabIndex={open ? 0 : -1}
            style={{ border: 0, fontFamily: "inherit", fontSize: "0.72rem" }}
          >
            {siteConfig.email}
          </a>
          <span>Nairobi, Kenya · {siteConfig.availability}</span>
        </div>
      </nav>
    </>
  );
}
