import type { MetadataRoute } from "next";
import { locales, localizePath } from "@/lib/i18n";
import { getPosts, postDate } from "@/lib/posts";
import { products, routes, siteConfig } from "@/lib/site";

type Freq = MetadataRoute.Sitemap[number]["changeFrequency"];

/**
 * Ngày sửa nội dung gần nhất của từng trang (lấy từ lịch sử git: lần commit cuối chạm vào
 * file trang và nội dung của nó). Cập nhật ngày ở đây khi sửa nội dung trang đó.
 * /blog là danh sách tự cập nhật theo cron; ngày dưới đây chỉ là lần sửa mã nguồn trang.
 */
const LAST_MODIFIED: Record<string, string> = {
  [routes.home]: "2026-12-28",
  [routes.solutions]: "2026-12-28",
  ...Object.fromEntries(products.map((p) => [p.href, "2026-12-28"])),
  [routes.services]: "2026-12-28",
  [routes.contact]: "2026-12-28",
  [routes.about]: "2026-12-28",
  [routes.blog]: "2026-12-26",
  [routes.privacy]: "2026-12-28", // khớp "Cập nhật" trong app/[lang]/privacy/page.tsx
  [routes.security]: "2026-12-28", // khớp "Cập nhật" trong app/[lang]/security/page.tsx
};

const PAGES: { path: string; changeFrequency: Freq; priority: number }[] = [
  { path: routes.home, changeFrequency: "monthly", priority: 1 },
  { path: routes.solutions, changeFrequency: "monthly", priority: 0.9 },
  ...products.map((p) => ({ path: p.href, changeFrequency: "monthly" as Freq, priority: 0.9 })),
  { path: routes.services, changeFrequency: "monthly", priority: 0.8 },
  { path: routes.contact, changeFrequency: "yearly", priority: 0.7 },
  { path: routes.about, changeFrequency: "yearly", priority: 0.6 },
  { path: routes.blog, changeFrequency: "daily", priority: 0.5 },
  { path: routes.security, changeFrequency: "yearly", priority: 0.5 },
  { path: routes.privacy, changeFrequency: "yearly", priority: 0.2 },
];

/** Mỗi trang có 2 URL (EN ở gốc, VI dưới /vi), kèm hreflang trỏ lẫn nhau. */
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;
  const posts = getPosts().filter((p) => p.status === "published");
  const latestPost = posts.map(postDate).sort().at(-1);
  const pages = [
    ...PAGES.map((p) => ({ ...p, lastModified: LAST_MODIFIED[p.path] })),
    ...(latestPost ? [{ path: routes.posts, changeFrequency: "weekly" as Freq, priority: 0.5, lastModified: latestPost }] : []),
    ...posts.map((p) => ({ path: routes.post(p.slug), changeFrequency: "yearly" as Freq, priority: 0.6, lastModified: postDate(p) })),
  ];
  return pages.flatMap((page) => {
    const languages = {
      ...Object.fromEntries(locales.map((l) => [l, u(localizePath(l, page.path))])),
      "x-default": u(page.path), // khớp alternatesFor(): bản EN ở gốc là mặc định
    };
    return locales.map((l) => ({
      url: u(localizePath(l, page.path)),
      lastModified: new Date(page.lastModified),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: { languages },
    }));
  });
}
