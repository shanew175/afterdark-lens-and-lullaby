"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { FrameItem, LightStage } from "@/data/frames";

interface FramesGalleryProps {
  frames: FrameItem[];
}

const STAGE_TEXT_COLOR: Record<LightStage, string> = {
  "golden-hour": "text-[#D99B52]",
  "blue-hour": "text-[#8CA6C6]",
  "neon-night": "text-[#C85A53]",
};

function FrameMedia({
  frame,
  priority = false,
}: {
  frame: FrameItem;
  priority?: boolean;
}) {
  if (frame.src) {
    return (
      <Image
        src={frame.src}
        alt={frame.alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
      />
    );
  }

  return (
    <div
      className="relative h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
      style={{ background: frame.placeholderBackground }}
    />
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
      {/* Borderless full-bleed 3:2 contact-sheet grid directly on #0A0A0C */}
      <div className="grid grid-cols-1 gap-x-4 gap-y-12 md:grid-cols-2 md:gap-x-5 md:gap-y-14">
        {frames.map((frame, index) => (
          <figure key={frame.id} className="flex flex-col gap-3.5">
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open ${frame.title} in lightbox`}
              className="group relative block aspect-[3/2] w-full overflow-hidden bg-[#0A0A0C] text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D99B52]"
            >
              <FrameMedia frame={frame} />
              <span className="pointer-events-none absolute inset-0 bg-[#0A0A0C]/0 transition-colors duration-300 group-hover:bg-[#0A0A0C]/10" />
            </button>

            {/* Single, de-duplicated metadata & caption block */}
            <figcaption className="flex flex-col gap-1.5 px-1 sm:px-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-mono text-xs tracking-[0.12em]">
                <span className="text-[#9A968E]">{frame.roll}</span>
                <span className="text-[#9A968E]">
                  {frame.location} ·{" "}
                  <span className="text-[#F2EFE9]/85">{frame.time}</span>
                </span>
              </div>

              <h3 className="font-serif text-xl font-light tracking-[-0.01em] text-[#F2EFE9] sm:text-2xl">
                <span
                  className={`font-mono text-xs uppercase tracking-[0.14em] ${STAGE_TEXT_COLOR[frame.stage]}`}
                >
                  {frame.stageLabel}
                </span>
                <span className="mx-2 text-[#9A968E]/60">·</span>
                {frame.title}
              </h3>

              <p className="max-w-xl font-sans text-sm font-normal leading-[1.65] text-[#9A968E]">
                {frame.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Full-screen darkroom Lightbox Modal */}
      {activeFrame && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeFrame.title} — Lightbox`}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0C]/95 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col gap-6 border border-[#F2EFE9]/10 bg-[#111114] p-5 sm:p-8"
          >
            {/* Lightbox top bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#F2EFE9]/10 pb-4">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="tracking-[0.14em] text-[#D99B52]">
                  {activeFrame.roll}
                </span>
                <span className="text-[#9A968E]">
                  ({String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(frames.length).padStart(2, "0")})
                </span>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close lightbox"
                className="border border-[#F2EFE9]/15 px-3 py-1 font-mono text-xs uppercase tracking-[0.16em] text-[#9A968E] transition-colors hover:border-[#C85A53] hover:text-[#F2EFE9]"
              >
                Close · Esc
              </button>
            </div>

            {/* Lightbox frame stage */}
            <div className="grid grid-cols-1 items-center gap-6 overflow-y-auto lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#0A0A0C]">
                  <FrameMedia frame={activeFrame} priority />
                </div>
              </div>

              {/* Metadata column */}
              <div className="flex flex-col justify-between gap-6 lg:col-span-4 lg:h-full">
                <div className="flex flex-col gap-3.5">
                  <span
                    className={`font-mono text-xs uppercase tracking-[0.16em] ${STAGE_TEXT_COLOR[activeFrame.stage]}`}
                  >
                    {activeFrame.stageLabel}
                  </span>

                  <h3 className="font-serif text-3xl font-light leading-tight text-[#F2EFE9]">
                    {activeFrame.title}
                  </h3>

                  <p className="font-sans text-[15px] font-normal leading-[1.7] text-[#9A968E]">
                    {activeFrame.caption}
                  </p>
                </div>

                <dl className="flex flex-col gap-3 border-t border-[#F2EFE9]/10 pt-4 font-mono text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#9A968E]/80">LOCATION</dt>
                    <dd className="text-right text-[#F2EFE9]">
                      {activeFrame.location}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#9A968E]/80">TIME</dt>
                    <dd className="text-right text-[#D99B52]">
                      {activeFrame.time}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#9A968E]/80">EXPOSURE</dt>
                    <dd className="text-right text-[#9A968E]">
                      {activeFrame.cameraNote}
                    </dd>
                  </div>
                </dl>

                {/* Prev / Next controls */}
                <div className="flex items-center justify-between gap-3 border-t border-[#F2EFE9]/10 pt-4">
                  <button
                    type="button"
                    onClick={showPrev}
                    className="flex-1 border border-[#F2EFE9]/15 px-4 py-2.5 font-sans text-xs uppercase tracking-[0.18em] text-[#9A968E] transition-colors hover:border-[#D99B52]/70 hover:text-[#F2EFE9]"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="flex-1 border border-[#F2EFE9]/15 px-4 py-2.5 font-sans text-xs uppercase tracking-[0.18em] text-[#9A968E] transition-colors hover:border-[#D99B52]/70 hover:text-[#F2EFE9]"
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
