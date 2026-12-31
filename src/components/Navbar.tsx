"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Frames", href: "#frames" },
  { label: "The Walk", href: "#the-walk" },
  { label: "About", href: "#about" },
  { label: "Inquire", href: "#inquire" },
];

export default function Navbar() {
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroThreshold = Math.max(window.innerHeight * 0.85, 420);
      setPastHero(window.scrollY > heroThreshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        pastHero || mobileOpen
          ? "border-b border-[#F2EFE9]/10 bg-[#0A0A0C]/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-5 sm:px-10">
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          className="font-mono text-xs font-normal uppercase tracking-[0.2em] text-[#F2EFE9] transition-colors hover:text-[#D99B52]"
        >
          LENS &amp; LULLABY{" "}
          <span className="text-[#9A968E]/60">|</span>{" "}
          <span className="text-[#D99B52]">AFTER DARK</span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-xs font-normal uppercase tracking-[0.2em] text-[#9A968E] transition-colors duration-200 hover:text-[#F2EFE9]"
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
          className="inline-flex items-center gap-2 border border-[#F2EFE9]/15 bg-[#0A0A0C]/60 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F2EFE9] backdrop-blur-sm transition-colors hover:border-[#D99B52] md:hidden"
        >
          <span>{mobileOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      {/* Mobile collapsible navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[#F2EFE9]/10 bg-[#0A0A0C]/95 px-6 py-6 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block font-sans text-xs font-normal uppercase tracking-[0.24em] text-[#9A968E] transition-colors hover:text-[#F2EFE9]"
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
