import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A0A0C",
          backgroundImage:
            "radial-gradient(circle at 78% 22%, rgba(217, 155, 82, 0.26) 0%, rgba(10, 10, 12, 0) 66%)",
          border: "2px solid rgba(217, 155, 82, 0.4)",
          borderRadius: "34px",
          fontFamily: "Georgia, serif",
          fontSize: "78px",
          letterSpacing: "-0.03em",
          color: "#F2EFE9",
        }}
      >
        <span>L</span>
        <span style={{ color: "rgba(110, 44, 52, 0.95)", margin: "0 6px" }}>
          |
        </span>
        <span style={{ fontStyle: "italic", color: "#D99B52" }}>A</span>
      </div>
    ),
    {
      ...size,
    }
  );
}
