import { getPosts } from "@/lib/posts";
import { products, routes, siteConfig } from "@/lib/site";

/**
 * /llms.txt sinh từ dữ liệu của site (giải pháp + bài blog), để tự cập nhật mỗi khi đăng bài mới (audit F26).
 * Google Search không dùng tệp này; nó chỉ có ích cho các agent có đọc llms.txt.
 */
export function GET() {
  const u = (p: string) => `${siteConfig.url}${p === "/" ? "" : p}`;
  const posts = getPosts().filter((p) => p.status === "published");
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.name} builds, runs and secures AI systems for businesses through four solutions: Software Factory, Enterprise AI Agents, AI Security and AI SEO. An in-house engineering team, founded in ${siteConfig.foundedYear} and based in Hanoi, Vietnam. ${siteConfig.name} is a brand of ${siteConfig.legalName} (USA). Takes on projects in Vietnam, Europe and the United States. Site languages: English (default) and Vietnamese (/vi).`,
    "",
    "## Solutions",
    "",
    `- [Solutions overview](${u(routes.solutions)}): the four solutions and how they fit together`,
    ...products.map((p) => `- [${p.name}](${u(p.href)}): ${p.short.en}`),
    "",
    "## Company",
    "",
    `- [Services: how to work with ${siteConfig.name}](${u(routes.services)}): Discovery & Proposal, fixed-scope project, or monthly engineers`,
    `- [About](${u(routes.about)}): the team and how we work`,
    `- [Contact](${u(routes.contact)}): engineers reply within 24 business hours`,
    `- [Security & data protection](${u(routes.security)}): on-prem option, access controls, approvals, credentials and what to ask for a GDPR review`,
    `- [Privacy policy](${u(routes.privacy)})`,
    "",
    ...(posts.length
      ? [`## Articles by ${siteConfig.name}`, "", ...posts.map((p) => `- [${p.en.title}](${u(routes.post(p.slug))}): ${p.en.description}`), ""]
      : []),
    "## Optional",
    "",
    `- [Blog](${u(routes.blog)}): ${siteConfig.name} articles plus links to third-party posts, which belong to their original authors`,
    `- [Vietnamese version](${u("/vi")}): the same pages in Vietnamese`,
    `- [Sitemap](${u("/sitemap.xml")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
