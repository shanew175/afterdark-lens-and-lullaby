import Footer from "@/components/Footer";
import FramesGallery from "@/components/FramesGallery";
import HeroVideo from "@/components/HeroVideo";
import Navbar from "@/components/Navbar";
import { SELECTED_FRAMES } from "@/data/frames";

/**
 * Primary inquiry link — swap this value with a Google Form URL whenever ready.
 */
const INQUIRY_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf85CY_uhW6D_zElDUkZvt01nIaLih6N60r-QK8w-Q-Fcmg_A/viewform?usp=dialog";

const BOOKING_STEPS = [
  {
    label: "01 / INQUIRE",
    description:
      "Share your date window and South Florida neighborhood. We'll pick a route and time it around the sunset forecast.",
  },
  {
    label: "02 / LOCK IN",
    description:
      "Sign the short digital agreement, reserve your evening with a retainer, and fill out a 3-minute vibe survey. We'll send over a field guide and your personalized twilight game plan.",
  },
  {
    label: "03 / WALK",
    description:
      "Meet at Golden Hour, wander through Blue Hour into Neon Night. Private high-res gallery delivered in 2–3 weeks—ready to download, share, and print.",
  },
];

const WALK_STEPS = [
  {
    number: "01",
    title: "Unscripted",
    body: "No rigid shot lists or forced direction — just a quiet evening walk through corners that feel like you.",
  },
  {
    number: "02",
    title: "Ambient Light",
    body: "Shot from golden hour through blue hour into neon night using streetlights, twilight, and available light rather than harsh studio flash.",
  },
  {
    number: "03",
    title: "The Edit",
    body: "A curated sequence of cinematic stills graded like an indie film frame.",
  },
];

export default function Home() {
  return (
    <div id="top" className="relative min-h-screen bg-[#0A0A0C] text-[#F2EFE9]">
      <Navbar />

      <main>
        {/* 1. HERO — Full-bleed living video (100vw × 100svh) */}
        <section className="relative flex h-[100svh] min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#0A0A0C]">
          <HeroVideo />

          {/* Hero typography anchored low-left, center unobstructed */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start gap-4 px-6 pb-12 sm:px-10 sm:pb-16">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A968E]">
              FORT LAUDERDALE · MIAMI · WEST PALM BEACH
            </p>

            <h1 className="font-serif text-[clamp(2.35rem,5.4vw,4.5rem)] font-light leading-[1.06] tracking-[-0.02em] text-[#F2EFE9]">
              A quiet walk after dark.
              <br />
              <span className="italic text-[#F2EFE9]/95">
                Somewhere between last light and late night.
              </span>
            </h1>

            <div className="flex w-full items-center justify-between gap-6 pt-3">
              <a
                href="#inquire"
                className="font-sans text-sm font-normal tracking-[0.04em] text-[#F2EFE9] underline decoration-[#F2EFE9]/40 underline-offset-[6px] transition-colors duration-200 hover:text-[#D99B52] hover:decoration-[#D99B52]"
              >
                Inquire for a Walk →
              </a>

              <a
                href="#frames"
                aria-label="Scroll to Selected Frames"
                className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A968E] transition-colors duration-200 hover:text-[#F2EFE9]"
              >
                Scroll ↓
              </a>
            </div>
          </div>
        </section>

        {/* 2. SELECTED FRAMES — Borderless 3:2 contact-sheet directly on #0A0A0C */}
        <section
          id="frames"
          className="scroll-mt-20 bg-[#0A0A0C] px-4 py-16 sm:px-6 md:py-20"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10">
            <div className="flex flex-col gap-1.5 px-2 sm:px-0">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A968E]">
                01 — THE WALK
              </span>
              <p className="font-sans text-base font-normal text-[#F2EFE9] sm:text-lg">
                Golden hour through late night.
              </p>
            </div>

            <FramesGallery frames={SELECTED_FRAMES} />
          </div>
        </section>

        {/* 3. THE WALK */}
        <section
          id="the-walk"
          className="scroll-mt-20 border-t border-[#F2EFE9]/10 bg-[#0A0A0C] px-6 py-16 sm:px-10 md:py-20"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
            <div className="flex flex-col gap-1.5">
              <span className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-[#9A968E]">
                The Walk
              </span>
              <h2 className="font-serif text-4xl font-light tracking-[-0.015em] text-[#F2EFE9] sm:text-5xl">
                How an evening unfolds.
              </h2>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#F2EFE9]/10 border-y border-[#F2EFE9]/10 md:grid-cols-3 md:divide-x md:divide-y-0">
              {WALK_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="flex flex-col gap-3.5 py-7 md:px-8 md:py-8 md:first:pl-0 md:last:pr-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs tracking-[0.16em] text-[#D99B52]">
                      {step.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px w-6 bg-[#C85A53]"
                    />
                    <span className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#F2EFE9]">
                      {step.title}
                    </span>
                  </div>
                  <p className="font-sans text-[15px] font-normal leading-[1.75] text-[#9A968E]">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>

            <p className="font-mono text-xs font-normal leading-relaxed tracking-[0.06em] text-[#9A968E]">
              Available across South Florida (Fort Lauderdale, Miami, Palm
              Beach) &amp; open to travel.{" "}
              <span className="text-[#F2EFE9]">
                Inquire for availability &amp; rates.
              </span>
            </p>
          </div>
        </section>

        {/* 4. ABOUT SHANE */}
        <section
          id="about"
          className="scroll-mt-20 border-t border-[#F2EFE9]/10 bg-[#0A0A0C] px-6 py-16 sm:px-10 md:py-20"
        >
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-12 md:gap-12">
            <div className="flex flex-col gap-1.5 md:col-span-4">
              <span className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-[#9A968E]">
                About
              </span>
              <h2 className="font-serif text-3xl font-light tracking-[-0.01em] text-[#F2EFE9] sm:text-4xl">
                Shane Williams
              </h2>
              <span className="font-mono text-xs tracking-[0.08em] text-[#9A968E]">
                Documentary Photographer · South Florida
              </span>
            </div>

            <div className="flex flex-col gap-4 md:col-span-8">
              <p className="max-w-[38ch] text-pretty font-serif text-2xl font-light leading-[1.42] text-[#F2EFE9]/95 sm:text-[1.75rem]">
                I&apos;m Shane Williams, a documentary photographer based in
                South Florida drawn to quiet twilight light, candid movement,
                and the feeling of a film still you want to linger&nbsp;on.
              </p>
              <p className="max-w-2xl font-sans text-[15px] font-normal leading-[1.8] text-[#9A968E] sm:text-base">
                Instead of staging portraits in bright midday sun, I walk with
                couples, small families, and friends as the sky drops into blue
                hour and streetlights take over—holding onto the small gestures,
                warm window reflections, and unhurried pace of a real night out.
              </p>
              <p className="mt-6 max-w-2xl text-[#F2EFE9]/90 leading-relaxed">
                <strong className="font-medium text-[#D99B52]">
                  After Dark is a passion project—not my full-time job.
                </strong>{" "}
                It exists purely for the craft of documenting your true selves,
                cinematically. Keeping it small means I only take on a
                handful of walks each month—so when we&apos;re out there
                together, there&apos;s no rush, just room to breathe, laugh, and
                be completely yourselves.
              </p>
              <p className="mt-4 max-w-2xl text-[#F2EFE9]/90 leading-relaxed">
                Every kind of love belongs in this light—across all genders,
                identities, and stories. If your heritage has its own way of
                dressing for the evening—the drape of an Indian sari catching
                the breeze, bold West African Ankara prints, vibrant Haitian
                lace, heirloom gold glowing under a streetlamp, or your favorite
                tailored wear—bring it with you. I want these frames to hold all
                the warmth, history, and texture of who you really are.
              </p>
            </div>
          </div>
        </section>

        {/* 5. INQUIRE */}
        <section
          id="inquire"
          className="scroll-mt-20 border-t border-[#F2EFE9]/10 bg-[#0A0A0C] px-6 pb-16 pt-16 sm:px-10 md:pb-20 md:pt-20"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
            {/* Quiet 3-step How Booking Works strip */}
            <div className="flex flex-col gap-6">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A968E]">
                How Booking Works
              </span>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
                {BOOKING_STEPS.map((step) => (
                  <div
                    key={step.label}
                    className="flex flex-col gap-3 border-t border-[#F2EFE9]/10 pt-5"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#9A968E]">
                      {step.label}
                    </span>
                    <p className="font-sans text-[15px] font-normal leading-[1.7] text-[#F2EFE9]/90">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
              <p className="max-w-3xl pt-2 font-sans text-sm font-normal leading-[1.75] text-[#9A968E]">
                Questions about outfits, locations, or feeling awkward in front
                of a camera? Reach out anytime—before, during, or after booking.
                Flexible weather rescheduling included.
              </p>
            </div>

            <div className="flex flex-col items-start gap-6">
              <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#D99B52]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#C85A53]"
                />
                Booking · Inquire for rates
              </span>

              <h2 className="font-serif text-4xl font-light leading-[1.08] tracking-[-0.015em] text-[#F2EFE9] sm:text-6xl">
                Let&apos;s take a walk{" "}
                <span className="italic text-[#D99B52]">after dark.</span>
              </h2>

              <div className="flex flex-col items-start gap-4 pt-1">
                <a
                  href={INQUIRY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 border border-[#C85A53]/70 bg-[#111114] px-7 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#F2EFE9] transition-colors duration-300 hover:border-[#D99B52] hover:bg-[#D99B52]/10"
                >
                  <span>Inquire About a Session</span>
                  <span
                    aria-hidden="true"
                    className="text-[#D99B52] transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </a>

                <p className="font-sans text-sm font-normal text-[#9A968E]">
                  Just have a question? Email{" "}
                  <a
                    href="mailto:afterdark@lensandlullaby.com"
                    className="text-[#F2EFE9]/90 underline decoration-[#F2EFE9]/20 underline-offset-4 transition-colors hover:text-[#D99B52] hover:decoration-[#D99B52]/60"
                  >
                    afterdark@lensandlullaby.com
                  </a>{" "}
                  or DM{" "}
                  <a
                    href="https://instagram.com/lensandlullaby.afterdark"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#F2EFE9]/90 underline decoration-[#F2EFE9]/20 underline-offset-4 transition-colors hover:text-[#D99B52] hover:decoration-[#D99B52]/60"
                  >
                    @lensandlullaby.afterdark
                  </a>
                </p>
              </div>

              <p className="font-mono text-xs font-normal tracking-[0.04em] text-[#9A968E]/80">
                ~90-minute twilight walk · Curated high-res digital gallery ·
                Limited Winter/Spring availability
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
