"use client";

import { useState, useSyncExternalStore } from "react";
import { HERO_MEDIA } from "@/data/frames";

const MOBILE_QUERY = "(max-width: 767px)";

function subscribeMobile(callback: () => void) {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getIsMobile() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function getServerIsMobile() {
  return false;
}

/**
 * Full-bleed living hero video.
 * - Uses `public/hero-mobile.mp4` on narrow viewports (<= 767px) when available,
 *   falling back automatically to `public/hero-desktop.mp4` (center-cropped).
 * - Displays `public/hero-poster.jpg` as poster and sits over a quiet darkroom
 *   ambient wash so the hero stays atmospheric even before media files are added.
 */
export default function HeroVideo() {
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getIsMobile,
    getServerIsMobile
  );
  const [mobileFailed, setMobileFailed] = useState(false);
  const [desktopFailed, setDesktopFailed] = useState(false);

  const useMobileSource = isMobile && !mobileFailed;
  const videoSrc = useMobileSource
    ? HERO_MEDIA.mobileVideo
    : HERO_MEDIA.desktopVideo;

  const handleVideoError = () => {
    if (useMobileSource) {
      setMobileFailed(true);
      return;
    }
    setDesktopFailed(true);
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0A0A0C]"
    >
      {/* Atmospheric darkroom base visible before video loads or while media is pending */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 52% at 78% 30%, rgba(217, 155, 82, 0.2) 0%, rgba(110, 44, 52, 0.08) 42%, rgba(10, 10, 12, 0) 76%), radial-gradient(68% 58% at 20% 42%, rgba(58, 80, 107, 0.34) 0%, rgba(10, 10, 12, 0) 74%), #0A0A0C",
        }}
      />

      {!desktopFailed && (
        <video
          key={videoSrc}
          src={videoSrc}
          poster={HERO_MEDIA.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          controls={false}
          onError={handleVideoError}
          className="h-full w-full object-cover object-center"
        />
      )}

      {/* Subtle light edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(88% 82% at 50% 44%, rgba(10, 10, 12, 0) 56%, rgba(10, 10, 12, 0.45) 100%)",
        }}
      />

      {/* Bottom 35–40% scrim melting seamlessly into #0A0A0C */}
      <div
        className="absolute inset-x-0 bottom-0 h-[44%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(10, 10, 12, 0) 0%, rgba(10, 10, 12, 0.48) 45%, rgba(10, 10, 12, 0.92) 84%, #0A0A0C 100%)",
        }}
      />
    </div>
  );
}
