import type { MetadataRoute } from "next";
import { posts, products, routes, siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;
  return [
    { url: u(routes.home), changeFrequency: "monthly", priority: 1 },
    { url: u(routes.solutions), changeFrequency: "monthly", priority: 0.9 },
    ...products.map((p) => ({ url: u(p.href), changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: u(routes.services), changeFrequency: "monthly", priority: 0.8 },
    { url: u(routes.about), changeFrequency: "yearly", priority: 0.6 },
    { url: u(routes.blog), changeFrequency: "weekly", priority: 0.5 },
    ...posts.map((p) => ({ url: u(routes.post(p.slug)), changeFrequency: "yearly" as const, priority: 0.4 })),
    { url: u(routes.privacy), changeFrequency: "yearly", priority: 0.2 },
  ];
}
