"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Frames", href: "#frames" },
  { label: "The Walk", href: "#the-walk" },
  { label: "About", href: "#about" },
  { label: "Inquire", href: "#inquire" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-surface-border/90 bg-bg-primary/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-10 sm:py-5">
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          className="font-serif text-lg font-light tracking-[0.01em] text-text-primary transition-colors hover:text-accent-halation sm:text-xl"
        >
          Lens &amp; Lullaby{" "}
          <span className="text-accent-maroon/80">|</span>{" "}
          <span className="italic text-accent-halation">After Dark</span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-xs font-normal uppercase tracking-[0.2em] text-text-secondary transition-colors duration-200 hover:text-text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 border border-surface-border bg-surface/70 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-text-secondary transition-colors hover:border-accent-maroon hover:text-text-primary md:hidden"
        >
          <span>{mobileOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      {/* Mobile collapsible navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-surface-border bg-bg-primary/95 px-6 py-6 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block font-sans text-xs font-normal uppercase tracking-[0.24em] text-text-secondary transition-colors hover:text-accent-halation"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
