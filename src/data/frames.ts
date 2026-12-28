export type LightStage = "golden-hour" | "blue-hour" | "neon-night";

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
  aspect: "landscape" | "portrait";
  /**
   * Drop real images into `public/frames/` (e.g. `public/frames/frame-01.jpg`)
   * and set `src: "/frames/frame-01.jpg"` to replace the atmospheric placeholder.
   */
  src?: string;
  alt: string;
  /** Cinematic placeholder backdrop used until `src` is provided */
  placeholderBackground: string;
  placeholderAccentLine: string;
}

export const SELECTED_FRAMES: FrameItem[] = [
  {
    id: "frame-01",
    roll: "ROLL 01 · FRAME 04A",
    title: "Last Light on the Causeway",
    caption:
      "Warm sodium horizon slipping behind palm silhouettes as the air cools off the Intracoastal.",
    location: "Fort Lauderdale, FL",
    time: "19:22 EST",
    cameraNote: "35mm · f/1.4 · 1/250s · ISO 400",
    stage: "golden-hour",
    stageLabel: "Golden Hour",
    aspect: "landscape",
    alt: "Golden hour documentary frame along a South Florida causeway",
    placeholderBackground:
      "radial-gradient(72% 60% at 76% 72%, rgba(212, 161, 90, 0.34) 0%, rgba(110, 44, 52, 0.16) 40%, rgba(16, 22, 26, 0.92) 78%), linear-gradient(180deg, #131B24 0%, #191716 55%, #0D0F0E 100%)",
    placeholderAccentLine: "from-accent-halation/70 via-accent-halation/20 to-transparent",
  },
  {
    id: "frame-02",
    roll: "ROLL 01 · FRAME 11A",
    title: "Salt Air & Quiet Steps",
    caption:
      "Walking barefoot off the boardwalk while the last amber reflection holds on wet concrete.",
    location: "Hollywood Beach, FL",
    time: "19:41 EST",
    cameraNote: "50mm · f/1.4 · 1/160s · ISO 800",
    stage: "golden-hour",
    stageLabel: "Last Light",
    aspect: "portrait",
    alt: "Last light portrait frame near the Atlantic boardwalk",
    placeholderBackground:
      "radial-gradient(68% 52% at 28% 26%, rgba(212, 161, 90, 0.26) 0%, rgba(22, 35, 54, 0.45) 52%, rgba(10, 13, 12, 0.96) 90%), linear-gradient(160deg, #1A1C1F 0%, #111614 100%)",
    placeholderAccentLine: "from-accent-halation/60 via-accent-cobalt/30 to-transparent",
  },
  {
    id: "frame-03",
    roll: "ROLL 02 · FRAME 07A",
    title: "Civil Twilight on Collins",
    caption:
      "Everything turns deep cobalt for twelve minutes; a single lobby lamp cuts across the sidewalk.",
    location: "Miami Beach, FL",
    time: "20:09 EST",
    cameraNote: "35mm · f/1.4 · 1/100s · ISO 1600",
    stage: "blue-hour",
    stageLabel: "Blue Hour",
    aspect: "portrait",
    alt: "Deep blue-hour documentary portrait on a quiet Miami Beach street",
    placeholderBackground:
      "radial-gradient(75% 62% at 32% 24%, rgba(36, 58, 85, 0.65) 0%, rgba(22, 35, 54, 0.72) 48%, rgba(10, 13, 12, 0.96) 92%), radial-gradient(32% 26% at 78% 78%, rgba(212, 161, 90, 0.16) 0%, rgba(10, 13, 12, 0) 70%)",
    placeholderAccentLine: "from-accent-cobalt/90 via-accent-blue-hour/60 to-transparent",
  },
  {
    id: "frame-04",
    roll: "ROLL 02 · FRAME 19A",
    title: "Between Rain & Streetlights",
    caption:
      "Puddles doubling the indigo sky while traffic thins down to a quiet hum.",
    location: "West Palm Beach, FL",
    time: "20:34 EST",
    cameraNote: "28mm · f/1.8 · 1/80s · ISO 2500",
    stage: "blue-hour",
    stageLabel: "Deep Blue Hour",
    aspect: "landscape",
    alt: "Blue-hour wide frame after an evening rain in West Palm Beach",
    placeholderBackground:
      "radial-gradient(66% 56% at 68% 30%, rgba(36, 58, 85, 0.58) 0%, rgba(22, 35, 54, 0.56) 44%, rgba(10, 13, 12, 0.96) 86%), radial-gradient(46% 36% at 22% 80%, rgba(31, 51, 42, 0.42) 0%, rgba(10, 13, 12, 0) 75%)",
    placeholderAccentLine: "from-accent-cobalt/80 via-accent-forest/60 to-transparent",
  },
  {
    id: "frame-05",
    roll: "ROLL 03 · FRAME 14A",
    title: "Corner Diner Halation",
    caption:
      "Red window glow spilling onto asphalt, warm tungsten inside, pine-dark shadows at the edges.",
    location: "Wynwood · Miami, FL",
    time: "21:16 EST",
    cameraNote: "35mm · f/1.4 · 1/60s · ISO 3200",
    stage: "neon-night",
    stageLabel: "Neon Night",
    aspect: "landscape",
    alt: "Nocturnal documentary frame lit by red neon and tungsten window light",
    placeholderBackground:
      "radial-gradient(52% 54% at 28% 58%, rgba(110, 44, 52, 0.58) 0%, rgba(10, 13, 12, 0) 72%), radial-gradient(40% 42% at 74% 38%, rgba(212, 161, 90, 0.24) 0%, rgba(10, 13, 12, 0) 68%), linear-gradient(180deg, #0D1210 0%, #0A0D0C 100%)",
    placeholderAccentLine: "from-accent-maroon/90 via-accent-halation/50 to-transparent",
  },
  {
    id: "frame-06",
    roll: "ROLL 03 · FRAME 29A",
    title: "After the Last Crossing",
    caption:
      "Sodium vapor overhead, slow laughter under an awning, and the stillness that only arrives after nine.",
    location: "Las Olas · Fort Lauderdale, FL",
    time: "21:48 EST",
    cameraNote: "50mm · f/1.2 · 1/50s · ISO 4000",
    stage: "neon-night",
    stageLabel: "Sodium Night",
    aspect: "portrait",
    alt: "Late-night documentary portrait under sodium streetlights in Fort Lauderdale",
    placeholderBackground:
      "radial-gradient(50% 46% at 64% 26%, rgba(212, 161, 90, 0.28) 0%, rgba(110, 44, 52, 0.34) 44%, rgba(10, 13, 12, 0.96) 84%), radial-gradient(55% 48% at 24% 82%, rgba(31, 51, 42, 0.45) 0%, rgba(10, 13, 12, 0) 72%)",
    placeholderAccentLine: "from-accent-halation/75 via-accent-maroon/65 to-transparent",
  },
];
