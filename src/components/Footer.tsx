import Link from "next/link";

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="w-full border-t border-[#F2EFE9]/10 bg-[#0A0A0C] text-[#9A968E]">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        {/* Top Row: Brand & Links */}
        <div className="flex flex-col gap-6 border-b border-[#F2EFE9]/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-serif text-lg tracking-wide text-[#F2EFE9]">
              Lens &amp; Lullaby | After Dark
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9A968E]">
              Shane Williams · South Florida
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em]"
          >
            <a
              href="mailto:afterdark@lensandlullaby.com"
              className="transition-colors hover:text-[#F2EFE9]"
            >
              afterdark@lensandlullaby.com
            </a>
            <a
              href="https://instagram.com/lensandlullaby.afterdark"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F2EFE9]"
            >
              @lensandlullaby.afterdark
            </a>
            <Link
              href="#inquire"
              className="transition-colors hover:text-[#F2EFE9]"
            >
              Inquire
            </Link>
          </nav>
        </div>

        {/* Bottom Row: Independent Studio Disclaimer & Copyright */}
        <div className="mt-8 flex flex-col gap-4">
          <p className="max-w-3xl font-mono text-[11px] leading-relaxed tracking-[0.02em] text-[#9A968E]/80">
            Lens &amp; Lullaby | After Dark is an independent photography
            studio. All photographs, films, and content on this site are
            creative works created and owned by Shane Williams.
          </p>

          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9A968E]/60">
            © {currentYear} Lens &amp; Lullaby | After Dark ·
            afterdark.lensandlullaby.com
          </p>
        </div>
      </div>
    </footer>
  );
}
