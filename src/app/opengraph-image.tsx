import { ImageResponse } from "next/og";

export const alt =
  "Lens & Lullaby | After Dark — South Florida Couples Photography";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

async function loadGoogleFont(
  family: string,
  text: string,
  italic = false
): Promise<ArrayBuffer | null> {
  try {
    const query = italic
      ? `family=${family}:ital,wght@1,400`
      : `family=${family}:wght@400`;
    const cssUrl = `https://fonts.googleapis.com/css2?${query}&text=${encodeURIComponent(
      text
    )}`;
    const css = await fetch(cssUrl, {
      headers: {
        // Request a format Satori/ImageResponse reliably supports (TTF/OTF)
        "User-Agent":
          "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
      },
    }).then((res) => (res.ok ? res.text() : ""));

    const match = css.match(/src:\s*url\(([^)]+)\)\s*format\(['"](?:truetype|opentype)['"]\)/);
    if (!match?.[1]) return null;

    const fontRes = await fetch(match[1]);
    return fontRes.ok ? await fontRes.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const [serifRegular, serifItalic, monoRegular, sansRegular] =
    await Promise.all([
      loadGoogleFont("Cormorant+Garamond", "Lens & Lullaby |"),
      loadGoogleFont("Cormorant+Garamond", "After Dark by Shane Williams", true),
      loadGoogleFont(
        "IBM+Plex+Mono",
        "SHANE WILLIAMS · SOUTH FLORIDA GOLDEN HOUR BLUE NEON NIGHT → afterdark.lensandlullaby.com"
      ),
      loadGoogleFont(
        "Instrument+Sans",
        "Unscripted twilight walks for couples, friends, and small groups. Real people, real light—just as the night unfolds."
      ),
    ]);

  const fonts: Array<{
    name: string;
    data: ArrayBuffer;
    style: "normal" | "italic";
    weight: 400;
  }> = [];

  if (serifRegular) {
    fonts.push({
      name: "Cormorant Garamond",
      data: serifRegular,
      style: "normal",
      weight: 400,
    });
  }
  if (serifItalic) {
    fonts.push({
      name: "Cormorant Garamond",
      data: serifItalic,
      style: "italic",
      weight: 400,
    });
  }
  if (monoRegular) {
    fonts.push({
      name: "IBM Plex Mono",
      data: monoRegular,
      style: "normal",
      weight: 400,
    });
  }
  if (sansRegular) {
    fonts.push({
      name: "Instrument Sans",
      data: sansRegular,
      style: "normal",
      weight: 400,
    });
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 88px",
          backgroundColor: "#0A0A0C",
          backgroundImage:
            "radial-gradient(48% 68% at 94% 48%, rgba(217, 155, 82, 0.24) 0%, rgba(186, 108, 42, 0.09) 42%, rgba(10, 10, 12, 0) 76%)",
          color: "#F2EFE9",
          position: "relative",
        }}
      >
        {/* Top subtle eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "1px",
              backgroundColor: "rgba(217, 155, 82, 0.8)",
            }}
          />
          <span
            style={{
              fontFamily: monoRegular ? "IBM Plex Mono" : "monospace",
              fontSize: "14px",
              letterSpacing: "0.22em",
              color: "#9A968E",
            }}
          >
            SHANE WILLIAMS · SOUTH FLORIDA
          </span>
        </div>

        {/* Center / Main Typography */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontFamily: serifRegular ? "Cormorant Garamond" : "Georgia, serif",
              fontSize: "82px",
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
              color: "#F2EFE9",
            }}
          >
            <span>Lens &amp; Lullaby</span>
            <span
              style={{
                color: "rgba(110, 44, 52, 0.9)",
                margin: "0 18px",
              }}
            >
              |
            </span>
            <span
              style={{
                fontStyle: "italic",
                color: "#D99B52",
              }}
            >
              After Dark
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              fontFamily: sansRegular ? "Instrument Sans" : "sans-serif",
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#9A968E",
            }}
          >
            <span>
              Unscripted twilight walks for couples, friends, and small groups.
            </span>
            <span>Real people, real light—just as the night unfolds.</span>
          </div>

          <span
            style={{
              fontFamily: serifItalic ? "Cormorant Garamond" : "Georgia, serif",
              fontStyle: "italic",
              fontSize: "26px",
              color: "#F2EFE9",
              marginTop: "6px",
            }}
          >
            by Shane Williams
          </span>
        </div>

        {/* Bottom hairline anchor bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(242, 239, 233, 0.14)",
            paddingTop: "24px",
            fontFamily: monoRegular ? "IBM Plex Mono" : "monospace",
            fontSize: "13px",
            letterSpacing: "0.2em",
            color: "#9A968E",
          }}
        >
          <span>GOLDEN HOUR → BLUE HOUR → NEON NIGHT</span>
          <span>afterdark.lensandlullaby.com</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fonts.length > 0 ? fonts : undefined,
    }
  );
}
