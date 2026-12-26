import type { LucideIcon } from "lucide-react";
import { Bot, Factory, ShieldCheck, TrendingUp } from "lucide-react";

/**
 * Central site configuration.
 * Đổi tên brand, link, nội dung sản phẩm/bài viết tại đây — mọi component đọc từ file này.
 */
export const siteConfig = {
  name: "AISys",
  shortName: "AISys",
  tagline: "AI Engineering & Security Ecosystem",
  description:
    "Xây dựng, vận hành và bảo mật hệ sinh thái AI cho doanh nghiệp: Software Factory, Enterprise AI Agents, AI Security và AI SEO.",
  contactEmail: "greenlabs80@gmail.com",
  copyrightYear: 2026,
  foundedYear: 2020,
  saasUrl: "https://toolgo.app/",
  url: "https://aisys.vn",
} as const;

export const routes = {
  home: "/",
  solutions: "/solutions",
  solution: (slug: string) => `/solutions/${slug}`,
  services: "/services",
  privacy: "/privacy",
  service: (slug: string) => `/services/${slug}`,
  blog: "/blog",
  about: "/about",
  contact: "/contact",
} as const;

export type ProductSlug = "ai-agents" | "software-factory" | "ai-security" | "ai-seo";

export type Product = {
  slug: ProductSlug;
  name: string;
  nameVi: string;
  label: string;
  icon: LucideIcon;
  /** Mô tả 1 dòng (dropdown, sơ đồ) */
  short: string;
  /** Màu nhận diện tinh tế cho icon */
  tint: string;
  href: string;
};

export const products: Product[] = [
  {
    slug: "ai-agents",
    name: "Enterprise AI Agents",
    nameVi: "Agent Doanh nghiệp",
    label: "Automation",
    icon: Bot,
    short: "Nền tảng Nexa: agent, workflow và routine tự động hoá nghiệp vụ 24/7 — nối vào CRM/ERP/Docs, có duyệt và kiểm soát chi phí",
    tint: "#3B82F6",
    href: routes.solution("ai-agents"),
  },
  {
    slug: "software-factory",
    name: "Software Factory",
    nameVi: "Nhà máy phần mềm",
    label: "Internal Core",
    icon: Factory,
    short: "Đội AI Agent theo vai trò (CTO, BA, Dev, QA, DevOps) làm việc trên GitHub, kỹ sư AISys định hướng và nghiệm thu",
    tint: "#8B5CF6",
    href: routes.solution("software-factory"),
  },
  {
    slug: "ai-security",
    name: "AI Security Services",
    nameVi: "Dịch vụ Bảo mật AI",
    label: "Security",
    icon: ShieldCheck,
    short: "Pentest web, API & hạ tầng bằng AI có người duyệt từng lệnh, kèm red-teaming chatbot và agent trước go-live",
    tint: "#10B981",
    href: routes.solution("ai-security"),
  },
  {
    slug: "ai-seo",
    name: "AI SEO Services",
    nameVi: "Dịch vụ AI SEO",
    label: "Growth",
    icon: TrendingUp,
    short: "SEO Agent tìm cơ hội từ Search Console, viết bài qua Quality Gate, đăng lên CMS và bảo vệ thứ hạng mỗi ngày",
    tint: "#22D3EE",
    href: routes.solution("ai-seo"),
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export type NavItem = { label: string; href: string; dropdown?: "solutions" };

export const navItems: NavItem[] = [
  { label: "Solutions", href: routes.solutions, dropdown: "solutions" },
  { label: "Services", href: routes.services },
  { label: "Blog", href: routes.blog },
  { label: "About Us", href: routes.about },
];

