import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Social share card (Facebook, WhatsApp, X, LinkedIn…). Latin text only:
// the OG renderer does not shape Arabic letters, so Arabic copy lives in the meta tags.
export const alt = "Matjari — Arabic fashion store";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/hero-fashion.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f2ece4" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 72px", gap: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ width: 84, height: 84, borderRadius: 22, background: "#2b2620", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="56" height="56" viewBox="0 0 64 64">
                <path d="M20 26h24l-2 24H22z" fill="none" stroke="#c97a45" strokeWidth="4" strokeLinejoin="round" />
                <path d="M26 26v-4a6 6 0 0 1 12 0v4" fill="none" stroke="#f7f3ee" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>
            <div style={{ fontSize: 72, fontWeight: 800, color: "#2b2620", display: "flex" }}>
              Matjari<span style={{ color: "#c97a45" }}>.</span>
            </div>
          </div>
          <div style={{ fontSize: 44, fontWeight: 700, color: "#2b2620", lineHeight: 1.2 }}>Modern fashion, the best prices.</div>
          <div style={{ fontSize: 28, color: "#6b6159" }}>Men · Women · Free shipping over 200 SAR</div>
          <div style={{ display: "flex", marginTop: 12 }}>
            <div style={{ background: "#c97a45", color: "white", fontSize: 26, fontWeight: 700, padding: "14px 32px", borderRadius: 999 }}>
              Shop now →
            </div>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={500} height={630} style={{ objectFit: "cover" }} alt="" />
      </div>
    ),
    size,
  );
}
