import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hero, site } from "@/data/site";

export const alt = `${site.name}: ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview image shown when the site is shared on social media or chat apps. */
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public", site.photo.src));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#0a0a0a", color: "#f5f5f3" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 72px", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: "#ff4d1f" }}>
            {hero.eyebrow}
          </div>
          <div style={{ display: "flex", fontSize: 120, fontWeight: 900, lineHeight: 0.9, marginTop: 28, letterSpacing: -4 }}>
            HITANSH
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", fontSize: 120, fontWeight: 900, lineHeight: 0.9, letterSpacing: -4 }}>
            SHARMA
            <div style={{ display: "flex", width: 28, height: 28, borderRadius: 999, background: "#ff4d1f", marginLeft: 12, marginBottom: 16 }} />
          </div>
          <div style={{ display: "flex", fontSize: 28, marginTop: 36, color: "#b5b5b2", maxWidth: 620 }}>{hero.intro}</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photoSrc} width={420} height={630} alt="" style={{ objectFit: "cover", filter: "grayscale(1)" }} />
      </div>
    ),
    size,
  );
}
