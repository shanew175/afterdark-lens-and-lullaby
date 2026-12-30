import Footer from "@/components/Footer";
import FramesGallery from "@/components/FramesGallery";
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
    <div id="top" className="evening-sky relative min-h-screen text-text-primary">
      <Navbar />

      <main>
        {/* 1. HERO — Golden Hour / Last Light fading downward into twilight */}
        <section className="relative flex min-h-[82vh] flex-col justify-between overflow-hidden px-6 pb-10 pt-28 sm:min-h-[86vh] sm:px-10 sm:pb-12 sm:pt-32">
          {/*
            RESERVED HERO BACKGROUND PHOTO SLOT
            Drop a wide dusk/blue-hour photo into `public/hero.jpg` and uncomment below:

            <Image
              src="/hero.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="pointer-events-none object-cover opacity-25 mix-blend-luminosity"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg-primary/65 via-bg-primary/45 to-transparent"
            />
          */}

          <div className="relative z-10 mx-auto my-auto flex w-full max-w-6xl flex-col items-start gap-6">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-accent-halation/80"
              />
              <span className="border border-accent-cobalt/70 bg-accent-blue-hour/50 px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-text-primary/95">
                SOUTH FLORIDA · OPEN TO TRAVEL
              </span>
            </div>

            {/* Title, subtitle, attribution */}
            <div className="flex flex-col gap-4">
              <h1 className="font-serif text-[clamp(2.85rem,7vw,5.75rem)] font-light leading-[1.01] tracking-[-0.02em] text-text-primary">
                Lens &amp; Lullaby{" "}
                <span className="text-accent-maroon/80">|</span>{" "}
                <span className="italic font-normal text-accent-halation">
                  After Dark
                </span>
              </h1>

              <p className="max-w-2xl font-sans text-base font-normal leading-[1.75] text-text-secondary sm:text-[17px]">
                Unscripted twilight walks for couples, friends, and small groups.
                <br className="hidden sm:inline" />{" "}
                Real people, real light—just as the night unfolds.
              </p>

              <p className="font-serif text-xl italic tracking-[0.02em] text-text-primary/85">
                by Shane Williams
              </p>
            </div>

            {/* Primary CTA & quiet secondary link */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
              <a
                href="#inquire"
                className="group inline-flex items-center gap-3 border border-accent-maroon bg-surface/85 px-7 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-text-primary transition-colors duration-300 hover:border-accent-halation hover:bg-accent-forest/35"
              >
                <span>Inquire for a Walk</span>
                <span
                  aria-hidden="true"
                  className="text-accent-halation transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>

              <a
                href="#frames"
                className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-text-secondary transition-colors duration-200 hover:text-text-primary"
              >
                View Selected Frames ↓
              </a>

              <a
                href="https://instagram.com/lensandlullaby.afterdark"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs font-normal tracking-[0.06em] text-[#9A968E] transition-colors duration-200 hover:text-[#F2EFE9]"
              >
                <svg
                  aria-hidden="true"
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                <span>@lensandlullaby.afterdark</span>
              </a>
            </div>
          </div>

          {/* Light progression anchor bar */}
          <div className="relative z-10 mx-auto mt-10 flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-surface-border/80 pt-5 font-mono text-sm tracking-[0.2em] md:text-base">
            <span className="text-text-primary/90">
              GOLDEN HOUR{" "}
              <span className="text-accent-halation">→</span> BLUE HOUR{" "}
              <span className="text-accent-cobalt">→</span> NEON NIGHT
            </span>
            <a
              href="#inquire"
              className="hidden text-xs tracking-[0.2em] text-text-secondary transition-colors duration-200 hover:text-text-primary sm:inline md:text-sm"
            >
              INQUIRE FOR RATES
            </a>
          </div>
        </section>

        {/* 2. SELECTED FRAMES — Deep Blue Hour wash */}
        <section
          id="frames"
          className="scroll-mt-20 px-6 py-16 sm:px-10 md:py-20"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-9">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div className="flex flex-col gap-1.5">
                <span className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-text-secondary">
                  Selected Frames
                </span>
                <h2 className="font-serif text-4xl font-light tracking-[-0.015em] text-text-primary sm:text-5xl">
                  From last light to late evening.
                </h2>
              </div>
              <p className="max-w-sm font-sans text-[13px] font-normal leading-[1.7] text-text-secondary">
                Select any frame to open the darkroom view with location, time,
                and exposure notes.
              </p>
            </div>

            <FramesGallery frames={SELECTED_FRAMES} />
          </div>
        </section>

        {/* 3. THE WALK — Transitioning seamlessly into Neon / Sodium Night */}
        <section
          id="the-walk"
          className="scroll-mt-20 border-t border-surface-border/75 px-6 py-16 sm:px-10 md:py-20"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
            <div className="flex flex-col gap-1.5">
              <span className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-text-secondary">
                The Walk
              </span>
              <h2 className="font-serif text-4xl font-light tracking-[-0.015em] text-text-primary sm:text-5xl">
                How an evening unfolds.
              </h2>
            </div>

            <div className="grid grid-cols-1 divide-y divide-surface-border border-y border-surface-border md:grid-cols-3 md:divide-x md:divide-y-0">
              {WALK_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="flex flex-col gap-3.5 py-7 md:px-8 md:py-8 md:first:pl-0 md:last:pr-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs tracking-[0.16em] text-accent-halation">
                      {step.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px w-6 bg-accent-maroon"
                    />
                    <span className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-text-primary">
                      {step.title}
                    </span>
                  </div>
                  <p className="font-sans text-[15px] font-normal leading-[1.75] text-text-secondary">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>

            <p className="font-mono text-xs font-normal leading-relaxed tracking-[0.06em] text-text-secondary">
              Available across South Florida (Fort Lauderdale, Miami, Palm
              Beach) &amp; open to travel.{" "}
              <span className="text-text-primary">
                Inquire for availability &amp; rates.
              </span>
            </p>
          </div>
        </section>

        {/* 4. ABOUT SHANE */}
        <section
          id="about"
          className="scroll-mt-20 border-t border-surface-border/75 px-6 py-16 sm:px-10 md:py-20"
        >
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-12 md:gap-12">
            <div className="flex flex-col gap-1.5 md:col-span-4">
              <span className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-text-secondary">
                About
              </span>
              <h2 className="font-serif text-3xl font-light tracking-[-0.01em] text-text-primary sm:text-4xl">
                Shane Williams
              </h2>
              <span className="font-mono text-xs tracking-[0.08em] text-text-secondary">
                Documentary Photographer · South Florida
              </span>
            </div>

            <div className="flex flex-col gap-4 md:col-span-8">
              <p className="max-w-[38ch] text-pretty font-serif text-2xl font-light leading-[1.42] text-text-primary/95 sm:text-[1.75rem]">
                I&apos;m Shane Williams, a documentary photographer based in
                South Florida drawn to quiet twilight light, candid movement,
                and the feeling of a film still you want to linger&nbsp;on.
              </p>
              <p className="max-w-2xl font-sans text-[15px] font-normal leading-[1.8] text-text-secondary sm:text-base">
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
          className="scroll-mt-20 border-t border-surface-border/75 px-6 pb-16 pt-16 sm:px-10 md:pb-20 md:pt-20"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
            {/* Quiet 3-step How Booking Works strip */}
            <div className="flex flex-col gap-6">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary">
                How Booking Works
              </span>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
                {BOOKING_STEPS.map((step) => (
                  <div
                    key={step.label}
                    className="flex flex-col gap-3 border-t border-surface-border/80 pt-5"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-text-secondary/90">
                      {step.label}
                    </span>
                    <p className="font-sans text-[15px] font-normal leading-[1.7] text-text-primary/90">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
              <p className="max-w-3xl pt-2 font-sans text-sm font-normal leading-[1.75] text-text-secondary">
                Questions about outfits, locations, or feeling awkward in front
                of a camera? Reach out anytime—before, during, or after booking.
                Flexible weather rescheduling included.
              </p>
            </div>

            <div className="flex flex-col items-start gap-6">
              <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-accent-halation">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-accent-maroon"
                />
                Booking · Inquire for rates
              </span>

              <h2 className="font-serif text-4xl font-light leading-[1.08] tracking-[-0.015em] text-text-primary sm:text-6xl">
                Let&apos;s take a walk{" "}
                <span className="italic text-accent-halation">after dark.</span>
              </h2>

              <div className="flex flex-col items-start gap-4 pt-1">
                <a
                  href={INQUIRY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 border border-accent-maroon bg-surface/90 px-7 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-text-primary transition-colors duration-300 hover:border-accent-halation hover:bg-accent-forest/35"
                >
                  <span>Inquire About a Session</span>
                  <span
                    aria-hidden="true"
                    className="text-accent-halation transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </a>

                <p className="font-sans text-sm font-normal text-text-secondary">
                  Just have a question? Email{" "}
                  <a
                    href="mailto:afterdark@lensandlullaby.com"
                    className="text-text-primary/90 underline decoration-surface-border underline-offset-4 transition-colors hover:text-accent-halation hover:decoration-accent-halation/60"
                  >
                    afterdark@lensandlullaby.com
                  </a>{" "}
                  or DM{" "}
                  <a
                    href="https://instagram.com/lensandlullaby.afterdark"
                    target="_blank"
                    rel="noreferrer"
                    className="text-text-primary/90 underline decoration-surface-border underline-offset-4 transition-colors hover:text-accent-halation hover:decoration-accent-halation/60"
                  >
                    @lensandlullaby.afterdark
                  </a>
                </p>
              </div>

              <p className="font-mono text-xs font-normal tracking-[0.04em] text-text-secondary/80">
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
