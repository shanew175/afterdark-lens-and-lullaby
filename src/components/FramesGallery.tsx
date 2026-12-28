"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { FrameItem, LightStage } from "@/data/frames";

interface FramesGalleryProps {
  frames: FrameItem[];
}

const STAGE_BADGE_STYLES: Record<LightStage, string> = {
  "golden-hour":
    "border-accent-halation/35 bg-accent-halation/10 text-accent-halation",
  "blue-hour":
    "border-accent-cobalt/70 bg-accent-blue-hour/70 text-text-primary/90",
  "neon-night":
    "border-accent-maroon/70 bg-accent-maroon/25 text-text-primary/90",
};

function FrameVisual({
  frame,
  priority = false,
  large = false,
}: {
  frame: FrameItem;
  priority?: boolean;
  large?: boolean;
}) {
  if (frame.src) {
    return (
      <Image
        src={frame.src}
        alt={frame.alt}
        fill
        priority={priority}
        sizes={
          large
            ? "(max-width: 1024px) 92vw, 72vw"
            : "(max-width: 768px) 100vw, 55vw"
        }
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
      />
    );
  }

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5 sm:p-7"
      style={{ background: frame.placeholderBackground }}
    >
      {/* Subtle 35mm viewfinder corner ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-4 h-3 w-3 border-l border-t border-text-primary/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t border-text-primary/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l border-text-primary/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r border-text-primary/20"
      />

      {/* Top contact-sheet metadata */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="font-mono text-xs tracking-[0.12em] text-text-primary/85">
          {frame.roll}
        </span>
        <span
          className={`border px-2 py-0.5 font-mono text-xs uppercase tracking-[0.12em] ${STAGE_BADGE_STYLES[frame.stage]}`}
        >
          {frame.stageLabel}
        </span>
      </div>

      {/* Center atmospheric horizon rule & still label */}
      <div className="relative z-10 my-auto flex flex-col gap-3 py-6">
        <div
          aria-hidden="true"
          className={`h-px w-24 bg-gradient-to-r ${frame.placeholderAccentLine}`}
        />
        <p
          className={`font-serif font-light tracking-[-0.01em] text-text-primary/95 ${
            large ? "text-3xl sm:text-4xl" : "text-2xl sm:text-[1.75rem]"
          }`}
        >
          {frame.title}
        </p>
        <p className="max-w-sm font-sans text-[13px] font-normal leading-relaxed text-text-secondary/95">
          {frame.caption}
        </p>
      </div>

      {/* Bottom darkroom exposure strip */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-t border-text-primary/10 pt-3 font-mono text-xs tracking-[0.08em] text-text-primary/75">
        <span>{frame.location}</span>
        <span className="text-accent-halation/90">{frame.time}</span>
      </div>
    </div>
  );
}

export default function FramesGallery({ frames }: FramesGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeModal = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + frames.length) % frames.length
    );
  }, [frames.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % frames.length
    );
  }, [frames.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeModal, showNext, showPrev]);

  const activeFrame = activeIndex !== null ? frames[activeIndex] : null;

  return (
    <>
      {/* Light progression indicator */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs tracking-[0.1em] text-text-secondary">
        <span className="text-accent-halation">19:22 · Golden Hour</span>
        <span aria-hidden="true" className="text-surface-border">
          →
        </span>
        <span className="text-text-primary/85">20:09 · Blue Hour</span>
        <span aria-hidden="true" className="text-surface-border">
          →
        </span>
        <span className="text-text-secondary">21:48 · Neon Night</span>
      </div>

      {/* Asymmetric editorial contact-sheet grid */}
      <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-12 md:gap-y-14">
        {frames.map((frame, index) => {
          const isLandscape = frame.aspect === "landscape";
          const colSpanClass = isLandscape ? "md:col-span-7" : "md:col-span-5";
          const editorialOffset = index % 2 === 1 ? "md:mt-8" : "";

          return (
            <figure
              key={frame.id}
              className={`${colSpanClass} ${editorialOffset} flex flex-col gap-4`}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open ${frame.title} in lightbox`}
                className={`group relative block w-full overflow-hidden border border-surface-border bg-surface text-left transition-colors duration-300 hover:border-accent-halation/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-halation ${
                  isLandscape ? "aspect-[3/2]" : "aspect-[4/5]"
                }`}
              >
                <FrameVisual frame={frame} />
                <span className="pointer-events-none absolute inset-0 bg-bg-primary/0 transition-colors duration-300 group-hover:bg-bg-primary/10" />
              </button>

              <figcaption className="flex flex-col gap-1.5 px-0.5">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs tracking-[0.12em] text-text-primary/80">
                    {frame.roll}
                  </span>
                  <span className="font-mono text-xs tracking-[0.08em] text-text-secondary">
                    {frame.location} · {frame.time}
                  </span>
                </div>
                <p className="font-serif text-lg font-light italic text-text-primary/90">
                  {frame.caption}
                </p>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Full-screen darkroom Lightbox Modal */}
      {activeFrame && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeFrame.title} — Lightbox`}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg-primary/95 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col gap-6 border border-surface-border bg-surface p-5 sm:p-8"
          >
            {/* Lightbox top bar */}
            <div className="flex items-center justify-between gap-4 border-b border-surface-border pb-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs tracking-[0.14em] text-accent-halation">
                  {activeFrame.roll}
                </span>
                <span className="font-mono text-xs text-text-secondary">
                  ({String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(frames.length).padStart(2, "0")})
                </span>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close lightbox"
                className="border border-surface-border px-3 py-1 font-mono text-xs uppercase tracking-[0.16em] text-text-secondary transition-colors hover:border-accent-maroon hover:text-text-primary"
              >
                Close · Esc
              </button>
            </div>

            {/* Lightbox frame stage */}
            <div className="grid grid-cols-1 items-center gap-6 overflow-y-auto lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div
                  className={`relative mx-auto w-full overflow-hidden border border-surface-border bg-bg-primary ${
                    activeFrame.aspect === "landscape"
                      ? "aspect-[3/2]"
                      : "aspect-[4/5] max-h-[60vh] w-auto"
                  }`}
                >
                  <FrameVisual frame={activeFrame} large priority />
                </div>
              </div>

              {/* Metadata column */}
              <div className="flex flex-col justify-between gap-6 lg:col-span-4 lg:h-full">
                <div className="flex flex-col gap-4">
                  <span
                    className={`w-fit border px-2.5 py-0.5 font-mono text-xs uppercase tracking-[0.14em] ${STAGE_BADGE_STYLES[activeFrame.stage]}`}
                  >
                    {activeFrame.stageLabel}
                  </span>

                  <h3 className="font-serif text-3xl font-light leading-tight text-text-primary">
                    {activeFrame.title}
                  </h3>

                  <p className="font-sans text-[15px] font-normal leading-[1.75] text-text-secondary">
                    {activeFrame.caption}
                  </p>
                </div>

                <dl className="flex flex-col gap-3 border-t border-surface-border pt-4 font-mono text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-text-secondary/70">LOCATION</dt>
                    <dd className="text-right text-text-primary">
                      {activeFrame.location}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-text-secondary/70">TIME</dt>
                    <dd className="text-right text-accent-halation">
                      {activeFrame.time}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-text-secondary/70">EXPOSURE</dt>
                    <dd className="text-right text-text-secondary">
                      {activeFrame.cameraNote}
                    </dd>
                  </div>
                </dl>

                {/* Prev / Next controls */}
                <div className="flex items-center justify-between gap-3 border-t border-surface-border pt-4">
                  <button
                    type="button"
                    onClick={showPrev}
                    className="flex-1 border border-surface-border px-4 py-2.5 font-sans text-xs uppercase tracking-[0.18em] text-text-secondary transition-colors hover:border-accent-halation/70 hover:text-text-primary"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="flex-1 border border-surface-border px-4 py-2.5 font-sans text-xs uppercase tracking-[0.18em] text-text-secondary transition-colors hover:border-accent-halation/70 hover:text-text-primary"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
