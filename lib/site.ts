import type { LucideIcon } from "lucide-react";
import { Bot, Factory, ShieldCheck, TrendingUp } from "lucide-react";
import type { L10n } from "@/lib/i18n";

/**
 * Central site configuration.
 * Đổi tên brand, link, nội dung sản phẩm/bài viết tại đây — mọi component đọc từ file này.
 */
export const siteConfig = {
  name: "AISys",
  shortName: "AISys",
  tagline: "AI Engineering & Security Ecosystem",
  description: {
    en: "We build, run and secure AI systems for businesses: Software Factory, Enterprise AI Agents, AI Security and AI SEO.",
    vi: "Xây dựng, vận hành và bảo mật hệ sinh thái AI cho doanh nghiệp: Software Factory, Enterprise AI Agents, AI Security và AI SEO.",
  } as L10n,
  // Đổi một chỗ này là cập nhật footer, trang liên hệ, privacy, form và JSON-LD.
  // (Thư từ form liên hệ đi theo biến môi trường CONTACT_TO ở app/api/contact/route.ts, không phải địa chỉ này.)
  contactEmail: "contact@aisys.vn",
  /** AISys là thương hiệu của Linkosys Inc. (thông tin theo https://linkosys.com/contact, xác nhận 2026-12-27). */
  legalName: "Linkosys Inc.",
  parentUrl: "https://linkosys.com",
  phone: { display: "+84 936 883 645", tel: "+84936883645" },
  /** Địa chỉ văn phòng AISys tại Việt Nam (chủ site cung cấp 2026-12-27). Chưa có mã bưu chính: không tự điền. */
  address: {
    street: "B5",
    locality: "Thanh Xuân",
    region: "Hà Nội",
    country: "VN",
    display: { en: "B5, Thanh Xuan, Hanoi, Vietnam", vi: "B5, Thanh Xuân, Hà Nội, Việt Nam" },
  },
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
  security: "/security",
  blog: "/blog",
  posts: "/blog/posts",
  post: (slug: string) => `/blog/${slug}`,
  about: "/about",
  contact: "/contact",
} as const;

export type ProductSlug = "ai-agents" | "software-factory" | "ai-security" | "ai-seo";

export type Product = {
  slug: ProductSlug;
  name: string;
  /** Tên mô tả ngắn theo ngôn ngữ */
  subtitle: L10n;
  label: string;
  icon: LucideIcon;
  /** Mô tả 1 dòng (dropdown, sơ đồ) */
  short: L10n;
  /** Màu nhận diện tinh tế cho icon */
  tint: string;
  href: string;
};

export const products: Product[] = [
  {
    slug: "ai-agents",
    name: "Enterprise AI Agents",
    subtitle: { en: "Business agents", vi: "Agent Doanh nghiệp" },
    label: "Automation",
    icon: Bot,
    short: {
      en: "The Nexa platform: agents, workflows and routines that run business tasks 24/7, wired into your CRM, ERP and docs, with approvals and cost control",
      vi: "Nền tảng Nexa: agent, workflow và routine tự động hoá nghiệp vụ 24/7 — nối vào CRM/ERP/Docs, có duyệt và kiểm soát chi phí",
    },
    tint: "#3B82F6",
    href: routes.solution("ai-agents"),
  },
  {
    slug: "software-factory",
    name: "Software Factory",
    subtitle: { en: "AI-native software delivery", vi: "Nhà máy phần mềm" },
    label: "Internal Core",
    icon: Factory,
    short: {
      en: "A role-based team of AI agents (CTO, BA, Dev, QA, DevOps) working in your GitHub repo, steered and signed off by AISys engineers",
      vi: "Đội AI Agent theo vai trò (CTO, BA, Dev, QA, DevOps) làm việc trên GitHub, kỹ sư AISys định hướng và nghiệm thu",
    },
    tint: "#8B5CF6",
    href: routes.solution("software-factory"),
  },
  {
    slug: "ai-security",
    name: "AI Security Services",
    subtitle: { en: "AI-driven security testing", vi: "Dịch vụ Bảo mật AI" },
    label: "Security",
    icon: ShieldCheck,
    short: {
      en: "AI-driven pentesting of web apps, APIs and infrastructure with a human approving every risky command, plus red-teaming of chatbots and agents before launch",
      vi: "Pentest web, API & hạ tầng bằng AI có người duyệt từng lệnh, kèm red-teaming chatbot và agent trước go-live",
    },
    tint: "#10B981",
    href: routes.solution("ai-security"),
  },
  {
    slug: "ai-seo",
    name: "AI SEO Services",
    subtitle: { en: "Autonomous SEO", vi: "Dịch vụ AI SEO" },
    label: "Growth",
    icon: TrendingUp,
    short: {
      en: "An SEO agent that finds opportunities in Search Console, writes articles through a Quality Gate, publishes to your CMS and guards your rankings every day",
      vi: "SEO Agent tìm cơ hội từ Search Console, viết bài qua Quality Gate, đăng lên CMS và bảo vệ thứ hạng mỗi ngày",
    },
    tint: "#22D3EE",
    href: routes.solution("ai-seo"),
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export type NavItem = { label: L10n; href: string; dropdown?: "solutions" };

export const navItems: NavItem[] = [
  { label: { en: "Solutions", vi: "Giải pháp" }, href: routes.solutions, dropdown: "solutions" },
  { label: { en: "Services", vi: "Dịch vụ" }, href: routes.services },
  { label: { en: "Blog", vi: "Blog" }, href: routes.blog },
  { label: { en: "About", vi: "Về chúng tôi" }, href: routes.about },
];

