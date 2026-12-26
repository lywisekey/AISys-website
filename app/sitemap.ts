import type { MetadataRoute } from "next";
import { locales, localizePath } from "@/lib/i18n";
import { products, routes, siteConfig } from "@/lib/site";

type Freq = MetadataRoute.Sitemap[number]["changeFrequency"];

const PAGES: { path: string; changeFrequency: Freq; priority: number }[] = [
  { path: routes.home, changeFrequency: "monthly", priority: 1 },
  { path: routes.solutions, changeFrequency: "monthly", priority: 0.9 },
  ...products.map((p) => ({ path: p.href, changeFrequency: "monthly" as Freq, priority: 0.9 })),
  { path: routes.services, changeFrequency: "monthly", priority: 0.8 },
  { path: routes.contact, changeFrequency: "yearly", priority: 0.7 },
  { path: routes.about, changeFrequency: "yearly", priority: 0.6 },
  { path: routes.blog, changeFrequency: "daily", priority: 0.5 },
  { path: routes.privacy, changeFrequency: "yearly", priority: 0.2 },
];

/** Mỗi trang có 2 URL (EN ở gốc, VI dưới /vi), kèm hreflang trỏ lẫn nhau. */
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;
  return PAGES.flatMap((page) => {
    const languages = Object.fromEntries(locales.map((l) => [l, u(localizePath(l, page.path))]));
    return locales.map((l) => ({
      url: u(localizePath(l, page.path)),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: { languages },
    }));
  });
}
