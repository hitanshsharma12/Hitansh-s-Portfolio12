import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon for iPhone and iPad. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "#0a0a0a",
          color: "#f5f5f3",
          fontSize: 84,
          fontWeight: 900,
          letterSpacing: -4,
        }}
      >
        HS
        <div style={{ display: "flex", width: 18, height: 18, borderRadius: 999, background: "#ff4d1f", marginLeft: 6, marginTop: 40 }} />
      </div>
    ),
    size,
  );
}
