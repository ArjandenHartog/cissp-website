import { ImageResponse } from "next/og";

export const alt = "CISSP · 400 Begrippen";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#0a0a0a", color: "#ffffff" }}>
        <div style={{ fontSize: 84, fontWeight: 700 }}>CISSP · 400 Begrippen</div>
        <div style={{ fontSize: 36, marginTop: 24 }}>Zoeken, flashcards en quiz</div>
      </div>
    ),
    size,
  );
}
