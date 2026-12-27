import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { isLocale } from "@/lib/i18n";
import { ogImageAlt } from "@/lib/seo";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Đọc logo một lần lúc nạp module (theo docs Next 16); đọc file trong hàm Image() bị cacheComponents coi là IO chưa cache → 500.
const logo = await readFile(join(process.cwd(), "public/brand/aisys-logo-dark.png"), "base64");
const src = `data:image/png;base64,${logo}`;

/** Một ảnh cho mỗi ngôn ngữ để alt (og:image:alt / twitter:image:alt) được dịch. */
export async function generateImageMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return [{ id: "og", size, contentType, alt: isLocale(lang) ? ogImageAlt[lang] : ogImageAlt.en }];
}

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 88, background: "#050507", color: "#fafafa" }}>
        <img src={src} width={420} height={120} alt="" />
        <div style={{ marginTop: 56, fontSize: 52, fontWeight: 600, letterSpacing: -1.5 }}>AI Engineering & Security Ecosystem</div>
        <div style={{ marginTop: 22, fontSize: 28, color: "#a1a1aa" }}>Software Factory · Enterprise AI Agents · AI Security · AI SEO</div>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 6, background: "#6761e9" }} />
      </div>
    ),
    size,
  );
}
