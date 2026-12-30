import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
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
            "radial-gradient(circle at 80% 20%, rgba(217, 155, 82, 0.28) 0%, rgba(10, 10, 12, 0) 68%)",
          border: "1px solid rgba(217, 155, 82, 0.45)",
          borderRadius: "6px",
          fontFamily: "Georgia, serif",
          fontSize: "15px",
          letterSpacing: "-0.02em",
          color: "#F2EFE9",
        }}
      >
        <span>L</span>
        <span style={{ color: "rgba(110, 44, 52, 0.95)", margin: "0 1px" }}>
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
