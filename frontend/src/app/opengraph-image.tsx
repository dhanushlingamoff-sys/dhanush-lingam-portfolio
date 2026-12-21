import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/**
 * Link-preview image (LinkedIn, WhatsApp, Slack, X…) for every page.
 * Built at build time; ImageResponse uses Geist by default, the site's font.
 * The photo is a smaller copy of public/images/dhanush-hero-v2.png — regenerate it if that photo changes.
 */
export const alt = `${site.name}, ${site.role} from ${site.location}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#18191c";
const MUTED = "#6b6d72";
const LINE = "#d7d7d8";
const ACCENT = "#3b5bff";
const HERO = "#8c8f93";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "src/app/_og/photo.png"));
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#ffffff", color: INK }}>
        {/* Left: text */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 760, padding: "64px 72px" }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 24 }}>
            <span style={{ marginRight: 10 }}>©</span>
            Code by Dhanush
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 80, lineHeight: 1, letterSpacing: -2.5 }}>{site.name}</div>
            <div style={{ fontSize: 40, lineHeight: 1.2, marginTop: 24, color: INK }}>{site.role}</div>
            <div style={{ display: "flex", width: "100%", height: 1, background: LINE, marginTop: 40 }} />
            <div style={{ fontSize: 22, marginTop: 28, color: MUTED }}>PHP · Laravel · Node.js · Express · MySQL · PostgreSQL</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", fontSize: 24, color: MUTED }}>
            <div style={{ display: "flex", width: 14, height: 14, borderRadius: 7, background: ACCENT, marginRight: 14 }} />
            {site.location}
          </div>
        </div>

        {/* Right: portrait on the hero grey, standing on the bottom edge */}
        <div style={{ display: "flex", flex: 1, position: "relative", background: HERO, justifyContent: "center", alignItems: "flex-end", overflow: "hidden" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse only renders <img> */}
          <img src={photoSrc} width={404 * 0.86} height={760 * 0.86} alt="" style={{ marginBottom: -70 }} />
        </div>
      </div>
    ),
    size,
  );
}
