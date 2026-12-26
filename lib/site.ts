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
  contactAnchor: "contact",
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
  post: (slug: string) => `/blog/${slug}`,
  about: "/about",
  contact: `/#${siteConfig.contactAnchor}`,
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

export type Post = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  /** dùng để chọn họa tiết minh họa bằng code */
  visual: "security" | "factory" | "agents";
};

export const posts: Post[] = [
  {
    slug: "prompt-injection-rag-7-lop-phong-thu",
    category: "AI Security",
    title: "Phòng chống Prompt Injection trong hệ thống RAG doanh nghiệp: 7 lớp phòng thủ thực chiến",
    excerpt:
      "Từ input sanitization, phân tách ngữ cảnh đến output filtering — kiến trúc guardrail nhiều tầng để bảo vệ LLM truy cập dữ liệu nội bộ.",
    readTime: "8 phút đọc",
    date: "18/12/2026",
    visual: "security",
  },
  {
    slug: "software-factory-rut-ngan-60-time-to-market",
    category: "Case Study",
    title: "Rút ngắn 60% thời gian ra mắt với Software Factory: bài học từ dự án nền tảng tài chính",
    excerpt:
      "Cách chuẩn hóa spec, AI-assisted coding và pipeline kiểm thử tự động giúp đội 12 kỹ sư phát hành mỗi tuần mà không tăng lỗi production.",
    readTime: "12 phút đọc",
    date: "04/12/2026",
    visual: "factory",
  },
  {
    slug: "ai-agent-erp-rbac-audit-log",
    category: "AI Agents",
    title: "Thiết kế AI Agent truy cập ERP an toàn: RBAC, audit log và human-in-the-loop",
    excerpt:
      "Mô hình phân quyền theo vai trò cho tool-calling, ghi vết mọi hành động của agent và điểm phê duyệt bắt buộc với tác vụ rủi ro cao.",
    readTime: "10 phút đọc",
    date: "21/11/2026",
    visual: "agents",
  },
];
