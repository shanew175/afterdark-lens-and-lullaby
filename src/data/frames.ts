export type LightStage = "golden-hour" | "blue-hour" | "neon-night";

export const HERO_MEDIA = {
  /** Drop your 16:9 hero clip into `public/hero-desktop.mp4` */
  desktopVideo: "/hero-desktop.mp4",
  /** Optional 9:16 mobile clip in `public/hero-mobile.mp4` (falls back to desktop clip if missing) */
  mobileVideo: "/hero-mobile.mp4",
  /** Drop your poster still into `public/hero-poster.jpg` */
  poster: "/hero-poster.jpg",
};

export interface FrameItem {
  id: string;
  roll: string;
  title: string;
  caption: string;
  location: string;
  time: string;
  cameraNote: string;
  stage: LightStage;
  stageLabel: string;
  /**
   * Drop real 3:2 horizontal stills into `public/frames/` (e.g. `public/frames/frame-01.jpg`)
   * and set `src: "/frames/frame-01.jpg"` to replace the atmospheric placeholder.
   */
  src?: string;
  alt: string;
  /** Cinematic placeholder backdrop used until `src` is provided */
  placeholderBackground: string;
}

export const SELECTED_FRAMES: FrameItem[] = [
  {
    id: "frame-01",
    roll: "ROLL 01 · FRAME 04A",
    title: "Last Light on the Causeway",
    caption:
      "Warm amber sky slipping behind palm silhouettes as the air cools off the Intracoastal.",
    location: "Fort Lauderdale, FL",
    time: "7:22 PM",
    cameraNote: "35mm · f/1.4 · 1/250s · ISO 400",
    stage: "golden-hour",
    stageLabel: "GOLDEN HOUR",
    alt: "Last light over palm silhouettes along a South Florida causeway",
    placeholderBackground:
      "radial-gradient(72% 60% at 76% 72%, rgba(217, 155, 82, 0.34) 0%, rgba(110, 44, 52, 0.16) 40%, rgba(10, 10, 12, 0.94) 80%), linear-gradient(180deg, #131B24 0%, #191716 55%, #0A0A0C 100%)",
  },
  {
    id: "frame-02",
    roll: "ROLL 01 · FRAME 11A",
    title: "Salt Air & Quiet Steps",
    caption:
      "Walking barefoot off the boardwalk while the last amber reflection holds on wet concrete.",
    location: "Hollywood Beach, FL",
    time: "7:41 PM",
    cameraNote: "50mm · f/1.4 · 1/160s · ISO 800",
    stage: "golden-hour",
    stageLabel: "LAST LIGHT",
    alt: "Amber reflection holding on wet concrete near the Atlantic boardwalk",
    placeholderBackground:
      "radial-gradient(68% 54% at 28% 28%, rgba(217, 155, 82, 0.28) 0%, rgba(58, 80, 107, 0.44) 54%, rgba(10, 10, 12, 0.96) 92%), linear-gradient(160deg, #1A1C1F 0%, #0A0A0C 100%)",
  },
  {
    id: "frame-03",
    roll: "ROLL 02 · FRAME 07A",
    title: "Blue Hour on Collins",
    caption:
      "Everything turns deep cobalt for twelve minutes; a single lobby lamp cuts across the sidewalk.",
    location: "Miami Beach, FL",
    time: "8:09 PM",
    cameraNote: "35mm · f/1.4 · 1/100s · ISO 1600",
    stage: "blue-hour",
    stageLabel: "BLUE HOUR",
    alt: "Deep cobalt blue hour on a quiet Miami Beach sidewalk",
    placeholderBackground:
      "radial-gradient(75% 62% at 32% 24%, rgba(58, 80, 107, 0.64) 0%, rgba(22, 35, 54, 0.72) 50%, rgba(10, 10, 12, 0.96) 92%), radial-gradient(34% 28% at 78% 76%, rgba(217, 155, 82, 0.18) 0%, rgba(10, 10, 12, 0) 70%)",
  },
  {
    id: "frame-04",
    roll: "ROLL 02 · FRAME 19A",
    title: "Between Rain & Streetlights",
    caption:
      "Puddles doubling the indigo sky while traffic thins down to a quiet hum.",
    location: "West Palm Beach, FL",
    time: "8:34 PM",
    cameraNote: "28mm · f/1.8 · 1/80s · ISO 2500",
    stage: "blue-hour",
    stageLabel: "DEEP BLUE HOUR",
    alt: "Indigo evening reflections in puddles after rain in West Palm Beach",
    placeholderBackground:
      "radial-gradient(66% 56% at 68% 30%, rgba(58, 80, 107, 0.58) 0%, rgba(22, 35, 54, 0.56) 44%, rgba(10, 10, 12, 0.96) 86%), radial-gradient(46% 36% at 22% 80%, rgba(31, 51, 42, 0.42) 0%, rgba(10, 10, 12, 0) 75%)",
  },
  {
    id: "frame-05",
    roll: "ROLL 03 · FRAME 14A",
    title: "Corner Diner Glow",
    caption:
      "Red window glow spilling onto asphalt, warm booth light inside, deep shadows at the edges.",
    location: "Wynwood · Miami, FL",
    time: "9:16 PM",
    cameraNote: "35mm · f/1.4 · 1/60s · ISO 3200",
    stage: "neon-night",
    stageLabel: "NEON NIGHT",
    alt: "Red window light spilling onto dark asphalt outside a corner diner",
    placeholderBackground:
      "radial-gradient(52% 54% at 28% 58%, rgba(200, 90, 83, 0.42) 0%, rgba(110, 44, 52, 0.34) 38%, rgba(10, 10, 12, 0) 74%), radial-gradient(40% 42% at 74% 38%, rgba(217, 155, 82, 0.24) 0%, rgba(10, 10, 12, 0) 68%), linear-gradient(180deg, #0D1010 0%, #0A0A0C 100%)",
  },
  {
    id: "frame-06",
    roll: "ROLL 03 · FRAME 29A",
    title: "After the Last Crossing",
    caption:
      "Warm streetlamps overhead, slow laughter under an awning, and the stillness that only arrives after nine.",
    location: "Las Olas · Fort Lauderdale, FL",
    time: "9:48 PM",
    cameraNote: "50mm · f/1.2 · 1/50s · ISO 4000",
    stage: "neon-night",
    stageLabel: "LATE NIGHT",
    alt: "Late-night walk under warm streetlamps on Las Olas Boulevard",
    placeholderBackground:
      "radial-gradient(50% 46% at 64% 26%, rgba(217, 155, 82, 0.28) 0%, rgba(200, 90, 83, 0.24) 44%, rgba(10, 10, 12, 0.96) 84%), radial-gradient(55% 48% at 24% 82%, rgba(31, 51, 42, 0.42) 0%, rgba(10, 10, 12, 0) 72%)",
  },
];
