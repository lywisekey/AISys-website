import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { isLocale } from "@/lib/i18n";
import { getPosts } from "@/lib/posts";
import { getProduct } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Đọc logo và danh sách bài một lần lúc nạp module (theo docs Next 16); đọc file trong hàm Image() bị cacheComponents coi là IO chưa cache → 500.
const logo = await readFile(join(process.cwd(), "public/brand/aisys-logo-dark.png"), "base64");
const src = `data:image/png;base64,${logo}`;
const posts = getPosts();

/** Ảnh chia sẻ riêng cho từng bài blog (LinkedIn/Slack), dùng chung cho BlogPosting.image. */
export async function generateImageMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const l = isLocale(lang) ? lang : "en";
  const post = posts.find((p) => p.slug === slug);
  return [{ id: "og", size, contentType, alt: post ? `${post[l].title} — AISys` : "AISys" }];
}

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const l = isLocale(lang) ? lang : "en";
  const post = posts.find((p) => p.slug === slug);
  const product = post ? getProduct(post.topic) : undefined;
  const tint = product?.tint ?? "#6761e9";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#050507", color: "#fafafa" }}>
        <img src={src} width={245} height={70} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: tint, textTransform: "uppercase", letterSpacing: 4 }}>{`Blog · ${product?.name ?? "AISys"}`}</div>
          <div style={{ marginTop: 22, fontSize: 60, fontWeight: 600, letterSpacing: -1.5, lineHeight: 1.12, maxWidth: 1040 }}>{post?.[l].title ?? "AISys Blog"}</div>
        </div>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 6, background: tint }} />
      </div>
    ),
    size,
  );
}
