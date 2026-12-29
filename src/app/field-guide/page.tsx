import type { Metadata } from "next";
import Link from "next/link";
import SavePdfButton from "@/components/SavePdfButton";

export const metadata: Metadata = {
  title: "The Twilight Field Guide — Lens & Lullaby | After Dark",
  description:
    "A quick prep note for your unscripted Golden Hour → Blue Hour → Neon Night walk.",
  robots: {
    index: false,
    follow: false,
  },
};

const ARC_STEPS = [
  {
    label: "01 / GOLDEN HOUR",
    accent: "#D99B52",
    description:
      "Soft, warm light before sunset. We ease in, walk, and let you settle.",
  },
  {
    label: "02 / BLUE HOUR",
    accent: "#3A506B",
    description:
      "That brief indigo window after the sun dips and city lights wake up.",
  },
  {
    label: "03 / NEON NIGHT",
    accent: "#C85A53",
    description:
      "Tungsten, storefronts, wet reflections, and unscripted late-evening energy.",
  },
];

const QUICK_REMINDERS = [
  "Arrive 15–30 minutes early to give yourself some grace with parking and settling in—twilight moves fast.",
  "Bring a small memento—ideally something your partner doesn't know about. A quiet surprise tucked in a pocket makes for the best unscripted moment later in the walk.",
  "Bring a light layer—South Florida evenings can dip once the sun goes down.",
  "No posing practice required. Just show up like you're heading out for an evening together.",
  "Flexible weather rescheduling is always included if rain rolls in.",
];

export default function FieldGuidePage() {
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

      {/* Printable 1-page Twilight Field Guide sheet */}
      <article
        className="field-guide-sheet mx-auto my-6 flex w-full max-w-[7.6in] flex-col justify-between gap-7 border border-[#242428] bg-[#0A0A0C] px-8 py-9 sm:px-11 sm:py-10 print:my-0 print:max-h-[10.5in] print:max-w-none print:gap-4 print:overflow-hidden print:border-0 print:px-12 print:py-10"
        style={{
          backgroundImage:
            "radial-gradient(56% 24% at 88% 4%, rgba(217, 155, 82, 0.14) 0%, rgba(10, 10, 12, 0) 72%), radial-gradient(60% 28% at 12% 46%, rgba(58, 80, 107, 0.18) 0%, rgba(10, 10, 12, 0) 76%), radial-gradient(48% 22% at 86% 92%, rgba(200, 90, 83, 0.12) 0%, rgba(10, 10, 12, 0) 74%)",
        }}
      >
        {/* 1. Header */}
        <header className="flex flex-col gap-3 border-b border-[#242428] pb-6 print:pb-5">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9A968E]">
              LENS &amp; LULLABY &nbsp;·&nbsp; AFTER DARK
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#D99B52] sm:inline">
              Client Prep · 01
            </span>
          </div>

          <h1 className="font-serif text-[2.65rem] font-light leading-[1.03] tracking-[-0.02em] text-[#F2EFE9] sm:text-[3.1rem] print:text-[2.75rem]">
            The Twilight <span className="italic text-[#D99B52]">Field Guide</span>
          </h1>

          <p className="max-w-xl font-sans text-[14px] font-normal leading-[1.6] text-[#9A968E]">
            A quick prep note for your unscripted{" "}
            <span className="text-[#D99B52]">Golden Hour</span> →{" "}
            <span className="text-[#8CA6C6]">Blue Hour</span> →{" "}
            <span className="text-[#C85A53]">Neon Night</span> walk.
          </p>
        </header>

        {/* 2. The Arc */}
        <section className="flex flex-col gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9A968E]">
            The Arc
          </span>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 print:grid-cols-3 print:gap-5">
            {ARC_STEPS.map((step) => (
              <div
                key={step.label}
                className="flex flex-col gap-2 pt-3.5"
                style={{ borderTop: `1px solid ${step.accent}` }}
              >
                <span
                  className="font-mono text-[11px] uppercase tracking-[0.16em]"
                  style={{ color: step.accent === "#3A506B" ? "#8CA6C6" : step.accent }}
                >
                  {step.label}
                </span>
                <p className="font-sans text-[13px] font-normal leading-[1.6] text-[#F2EFE9]/90">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. What to Wear */}
        <section className="flex flex-col gap-4 border-t border-[#242428] pt-6 print:pt-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9A968E]">
            What to Wear
          </span>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 print:grid-cols-2 print:gap-6">
            <div className="flex flex-col gap-1.5 bg-[#111114]/85 p-4 print:bg-[#111114]">
              <h2 className="font-serif text-xl font-light text-[#F2EFE9]">
                Keep it cohesive, not matching
              </h2>
              <p className="font-sans text-[13px] font-normal leading-[1.65] text-[#9A968E]">
                Textured neutrals, deep tones (burgundy, slate, olive, cream),
                or denim that feels like you. Avoid bright neon logos or busy
                micro-patterns.
              </p>
            </div>

            <div className="flex flex-col gap-1.5 bg-[#111114]/85 p-4 print:bg-[#111114]">
              <h2 className="font-serif text-xl font-light text-[#F2EFE9]">
                Footwear
              </h2>
              <p className="font-sans text-[13px] font-normal leading-[1.65] text-[#9A968E]">
                Wear comfortable walking shoes—we&apos;ll be covering ground. If
                you want a dressier pair for a specific blue-hour or neon stop,
                bring them along for a quick swap.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Quick Reminders */}
        <section className="flex flex-col gap-3.5 border-t border-[#242428] pt-6 print:pt-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9A968E]">
            Quick Reminders
          </span>

          <ul className="flex flex-col gap-2.5">
            {QUICK_REMINDERS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 font-sans text-[13px] font-normal leading-[1.6] text-[#F2EFE9]/90"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-[#D99B52]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 5. Footer */}
        <footer className="flex flex-col gap-1.5 border-t border-[#242428] pt-5 font-mono text-[11px] tracking-[0.06em] text-[#9A968E] sm:flex-row sm:items-center sm:justify-between print:flex-row print:items-center print:justify-between print:pt-4 print:text-[10px]">
          <span>
            Questions anytime:{" "}
            <a
              href="mailto:afterdark@lensandlullaby.com"
              className="text-[#F2EFE9]/90 transition-colors hover:text-[#D99B52]"
            >
              afterdark@lensandlullaby.com
            </a>{" "}
            ·{" "}
            <a
              href="https://instagram.com/lensandlullaby.afterdark"
              target="_blank"
              rel="noreferrer"
              className="text-[#F2EFE9]/90 transition-colors hover:text-[#D99B52]"
            >
              @lensandlullaby.afterdark
            </a>
          </span>
          <span className="whitespace-nowrap print:text-[10px]">
            © 2026 Lens &amp; Lullaby
          </span>
        </footer>
      </article>
    </div>
  );
}
