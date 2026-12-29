import type { Metadata } from "next";
import Link from "next/link";
import SavePdfButton from "@/components/SavePdfButton";

export const metadata: Metadata = {
  title: "Your Walk After Dark — Lens & Lullaby | After Dark",
  description:
    "Shaun & Mani · Friday, January 1, 2027 · Fort Lauderdale twilight walk schedule.",
  robots: {
    index: false,
    follow: false,
  },
};

const TIMELINE_BLOCKS = [
  {
    heading: "4:45 PM — Meet & Warm Up (Golden Hour)",
    accent: "#D99B52",
    labelColor: "#D99B52",
    copy: "Park & meet at Riverwalk Center Garage (150 SE 2nd St). We'll take our time, shake off the first few minutes, and wander down toward Huizenga Park / Riverwalk while the sun is low and warm.",
  },
  {
    heading: "5:25 PM — The Fade (Blue Hour)",
    accent: "#3A506B",
    labelColor: "#8CA6C6",
    copy: "Easy stroll east along the New River waterfront and bridges (335 SE 6th Ave) as the sky drops into indigo and streetlamps flicker on.",
  },
  {
    heading: "6:00 PM — Streetlight Walk (Early Night)",
    accent: "#9A968E",
    labelColor: "#9A968E",
    copy: "Drift up onto East Las Olas Blvd (600–1000 block) for recessed doorways, warm overhangs, crosswalks, and city reflections.",
  },
  {
    heading: "6:30 PM — Window Closer (Wrap ~7:00 PM)",
    accent: "#C85A53",
    labelColor: "#C85A53",
    copy: "Finish with a cozy window moment near Golden Lyon (620 E Las Olas) or Louie Bossi's (1032 E Las Olas).",
  },
];

export default function ItineraryPage() {
  return (
    <div className="field-guide-shell min-h-screen bg-[#0A0A0C] text-[#F2EFE9]">
      {/* Screen-only quiet utility bar */}
      <div className="mx-auto flex w-full max-w-[7.6in] items-center justify-between px-6 pt-8 print:hidden sm:px-0">
        <Link
          href="/"
          className="font-mono text-xs uppercase tracking-[0.16em] text-[#9A968E] transition-colors hover:text-[#F2EFE9]"
        >
          ← Back to Lookbook
        </Link>
        <SavePdfButton />
      </div>

      {/* Printable 1-page Twilight Schedule sheet */}
      <article
        className="field-guide-sheet mx-auto my-6 flex w-full max-w-[7.6in] flex-col justify-between gap-7 border border-[#242428] bg-[#0A0A0C] px-8 py-9 sm:px-11 sm:py-10 print:my-0 print:max-h-[10.5in] print:max-w-none print:gap-4 print:overflow-hidden print:border-0 print:px-12 print:py-10"
        style={{
          backgroundImage:
            "radial-gradient(56% 24% at 88% 4%, rgba(217, 155, 82, 0.14) 0%, rgba(10, 10, 12, 0) 72%), radial-gradient(60% 28% at 12% 48%, rgba(58, 80, 107, 0.18) 0%, rgba(10, 10, 12, 0) 76%), radial-gradient(48% 22% at 86% 92%, rgba(200, 90, 83, 0.12) 0%, rgba(10, 10, 12, 0) 74%)",
        }}
      >
        {/* Header */}
        <header className="flex flex-col gap-3 border-b border-[#242428] pb-6 print:pb-4">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9A968E]">
              LENS &amp; LULLABY | AFTER DARK
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#D99B52] sm:inline">
              Client Itinerary
            </span>
          </div>

          <h1 className="font-serif text-[2.65rem] font-light leading-[1.03] tracking-[-0.02em] text-[#F2EFE9] sm:text-[3.1rem] print:text-[2.65rem]">
            Your Walk{" "}
            <span className="italic text-[#D99B52]">After Dark</span>
          </h1>

          <p className="font-mono text-[12px] font-normal tracking-[0.04em] text-[#9A968E] print:text-[11px]">
            Shaun &amp; Mani · Friday, January 1, 2027 · Fort Lauderdale (Sunset
            ~5:38 PM)
          </p>
        </header>

        {/* Vertical Minimal Timeline */}
        <section className="flex flex-col gap-5 print:gap-3.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9A968E]">
            The Route &amp; Timing
          </span>

          <div className="relative flex flex-col gap-5 border-l border-[#242428] pl-6 print:gap-4">
            {TIMELINE_BLOCKS.map((block) => (
              <div
                key={block.heading}
                className="relative flex flex-col gap-2 bg-[#111114]/70 px-5 py-4 print:bg-[#111114] print:px-4 print:py-3"
                style={{ borderLeft: `2px solid ${block.accent}` }}
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-5 h-2 w-2 rounded-full"
                  style={{ backgroundColor: block.accent }}
                />
                <h2
                  className="font-mono text-[12px] font-medium uppercase tracking-[0.14em] print:text-[11px]"
                  style={{ color: block.labelColor }}
                >
                  {block.heading}
                </h2>
                <p className="font-sans text-[14px] font-normal leading-[1.65] text-[#F2EFE9]/90 print:text-[13px] print:leading-[1.55]">
                  {block.copy}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footnote Callout */}
        <aside className="border-t border-[#242428] pt-5 print:pt-4">
          <p className="border-l-2 border-[#D99B52]/55 pl-4 font-sans text-[13px] font-normal leading-[1.65] text-[#9A968E] print:text-[12px]">
            No stress on exact timestamps—we&apos;ll follow the light and the
            pace of the walk. Bring comfy walking shoes, soft dark layers, and
            arrive 15–30 minutes early if you want extra buffer.
          </p>
        </aside>

        {/* Footer */}
        <footer className="border-t border-[#242428] pt-5 font-mono text-[11px] tracking-[0.05em] text-[#9A968E] print:pt-3.5 print:text-[10px]">
          <span className="whitespace-nowrap print:text-[10px]">
            afterdark.lensandlullaby.com · afterdark@lensandlullaby.com ·
            @lensandlullaby.afterdark
          </span>
        </footer>
      </article>
    </div>
  );
}
