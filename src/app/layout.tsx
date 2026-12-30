import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Instrument_Sans,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lens & Lullaby | After Dark — South Florida Couples Photography",
  description:
    "Unscripted twilight walks for couples, friends, and small groups. Real people, real light—just as the night unfolds.",
  metadataBase: new URL("https://afterdark.lensandlullaby.com"),
  openGraph: {
    title: "Lens & Lullaby | After Dark — South Florida Couples Photography",
    description:
      "Unscripted twilight walks for couples, friends, and small groups. Real people, real light—just as the night unfolds.",
    url: "https://afterdark.lensandlullaby.com",
    siteName: "Lens & Lullaby | After Dark",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lens & Lullaby | After Dark — South Florida Couples Photography",
    description:
      "Unscripted twilight walks for couples, friends, and small groups. Real people, real light—just as the night unfolds.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${instrumentSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full bg-bg-primary text-text-primary font-sans antialiased">
        {/* Ultra-subtle ambient film-grain overlay sitting strictly behind foreground text */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-0"
        />
        <div className="relative z-10 min-h-full">{children}</div>
      </body>
    </html>
  );
}
