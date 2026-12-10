import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#2b2620" }}>
        <svg width="120" height="120" viewBox="0 0 64 64">
          <path d="M20 26h24l-2 24H22z" fill="none" stroke="#c97a45" strokeWidth="4" strokeLinejoin="round" />
          <path d="M26 26v-4a6 6 0 0 1 12 0v4" fill="none" stroke="#f7f3ee" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size,
  );
}
