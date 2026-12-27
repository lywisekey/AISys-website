import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { isLocale } from "@/lib/i18n";
import { getProduct } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Đọc logo một lần lúc nạp module (theo docs Next 16); đọc file trong hàm Image() bị cacheComponents coi là IO chưa cache → 500.
const logo = await readFile(join(process.cwd(), "public/brand/aisys-logo-dark.png"), "base64");
const src = `data:image/png;base64,${logo}`;

/** Ảnh OG riêng cho từng giải pháp (để chia sẻ LinkedIn không ra cùng một ảnh), alt dịch theo ngôn ngữ. */
export async function generateImageMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const l = isLocale(lang) ? lang : "en";
  const product = getProduct(slug);
  return [{ id: "og", size, contentType, alt: product ? `${product.name} — AISys: ${product.short[l]}` : "AISys" }];
}

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const l = isLocale(lang) ? lang : "en";
  const product = getProduct(slug);
  const tint = product?.tint ?? "#6761e9";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#050507", color: "#fafafa" }}>
        <img src={src} width={245} height={70} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: tint, textTransform: "uppercase", letterSpacing: 4 }}>{product?.subtitle[l] ?? ""}</div>
          <div style={{ marginTop: 18, fontSize: 76, fontWeight: 600, letterSpacing: -2 }}>{product?.name ?? "AISys"}</div>
          <div style={{ marginTop: 24, fontSize: 30, lineHeight: 1.35, color: "#a1a1aa", maxWidth: 1000 }}>{product?.short[l] ?? ""}</div>
        </div>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 6, background: tint }} />
      </div>
    ),
    size,
  );
}
