import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { L10n, Locale } from "@/lib/i18n";
import type { ProductSlug } from "@/lib/site";

/**
 * Bài viết của AISys: tóm tắt + góc nhìn riêng về một bài đáng đọc từ nguồn khác.
 * Mỗi bài là một file JSON trong content/blog/. Nội dung do AISys viết bằng lời của mình,
 * không chép nguyên văn, không lấy ảnh của bài gốc; cuối bài ghi nguồn và link sang bài gốc.
 *
 * status "draft": chỉ hiện khi chạy `next dev` (để duyệt), không có trên production.
 * Duyệt xong: đổi status thành "published" và điền publishedAt (YYYY-MM-DD).
 */

export type PostSection = { heading: string; body: string[] };

export type PostBody = {
  title: string;
  /** title thẻ <title> (không gồm tên brand), để tổng độ dài kèm " | AISys" ≤ 60 ký tự; thiếu thì dùng `title` */
  metaTitle?: string;
  /** meta description, 120–155 ký tự */
  description: string;
  /** đoạn mở đầu: bài gốc nói gì, vì sao đáng đọc */
  intro: string;
  /** các ý chính, viết lại bằng lời của AISys */
  sections: PostSection[];
  /** góc nhìn AISys: điều này có ý nghĩa gì với doanh nghiệp */
  takeaway: string[];
};

export type Post = {
  slug: string;
  status: "draft" | "published";
  /** ngày đăng trên aisys.vn (YYYY-MM-DD); null khi còn nháp */
  publishedAt: string | null;
  /** ngày sửa nội dung thật gần nhất (YYYY-MM-DD); thiếu thì dateModified = publishedAt */
  updatedAt?: string;
  topic: ProductSlug;
  source: { name: string; title: string; url: string; author?: string; date: string };
  /**
   * Tên người viết bài trên aisys.vn, phải trùng `name` trong `team` (lib/content/company.*.ts).
   * Có thì BlogPosting.author là Person; thiếu thì author là Organization AISys.
   * TO CONFIRM: ai trong đội ngũ viết/duyệt từng bài — repo chưa ghi nên các bài hiện có chưa điền.
   */
  author?: string;
} & L10n<PostBody>;

const DIR = path.join(process.cwd(), "content", "blog");
const showDrafts = process.env.NODE_ENV !== "production";

function load(): Post[] {
  let files: string[] = [];
  try {
    files = fs.readdirSync(DIR).filter((f) => f.endsWith(".json"));
  } catch {
    return [];
  }
  return files
    .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as Post)
    .filter((p) => p.status === "published" || showDrafts)
    .sort((a, b) => (b.publishedAt ?? b.source.date).localeCompare(a.publishedAt ?? a.source.date));
}

/** Bài hiển thị được (production: chỉ bài đã đăng; dev: cả nháp). */
export function getPosts(): Post[] {
  return load();
}

export function getPost(slug: string): Post | undefined {
  return load().find((p) => p.slug === slug);
}

/** Số phút đọc ước tính (~220 từ/phút). */
export function readingMinutes(post: Post, lang: Locale): number {
  const b = post[lang];
  const words = [b.intro, ...b.sections.flatMap((s) => [s.heading, ...s.body]), ...b.takeaway].join(" ").split(/\s+/).length;
  return Math.max(2, Math.ceil(words / 220));
}

/** Ngày dùng để sắp xếp / hiển thị. */
export const postDate = (p: Post) => p.publishedAt ?? p.source.date;
