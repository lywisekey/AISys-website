import type { L10n } from "@/lib/i18n";
import type { ProductSlug } from "@/lib/site";

/**
 * Title & description (và alt ảnh OG) theo ngôn ngữ cho 11 trang.
 * Mục tiêu: title 45–60 ký tự, description 120–155 ký tự. Dùng `title: { absolute }`
 * nên đã gồm tên thương hiệu — template ở layout không thêm nữa.
 */
type Meta = { title: L10n; description: L10n };

export const pageMeta = {
  home: {
    title: {
      en: "AISys: AI Software Factory, Agents, Security & SEO",
      vi: "AISys: Nhà máy phần mềm AI, Agent, Bảo mật & AI SEO",
    },
    description: {
      en: "AISys builds, runs and secures AI systems for businesses: Software Factory, Enterprise AI Agents, AI Security and AI SEO, built by an in-house team.",
      vi: "AISys xây dựng, vận hành và bảo mật hệ thống AI cho doanh nghiệp: Software Factory, Enterprise AI Agents, AI Security và AI SEO, do đội kỹ sư in-house làm.",
    },
  },
  solutions: {
    title: {
      en: "AI Solutions: Agents, Software Factory, Security, SEO",
      vi: "Giải pháp AI: Agent, Software Factory, Bảo mật, SEO | AISys",
    },
    description: {
      en: "Four AISys solutions, each one a system running in production every day: Enterprise AI Agents, Software Factory, AI Security and AI SEO, from one in-house team.",
      vi: "Bốn giải pháp của AISys, mỗi giải pháp là một hệ thống đang chạy thật mỗi ngày: Enterprise AI Agents, Software Factory, AI Security và AI SEO.",
    },
  },
  services: {
    title: {
      en: "Working with AISys: Discovery, Projects, Engineers",
      vi: "Làm việc với AISys: Khảo sát, trọn gói, kỹ sư theo tháng",
    },
    description: {
      en: "Three ways to work with AISys: Discovery & Proposal, a fixed-scope project or monthly engineers, quoted by scope from the first 60-minute call to handover.",
      vi: "Ba cách hợp tác với AISys: Khảo sát & Đề xuất, Dự án trọn gói hoặc Kỹ sư theo tháng, báo giá theo phạm vi từ buổi đầu 60 phút đến khi bàn giao.",
    },
  },
  about: {
    title: {
      en: "About AISys: A Small Engineering Team Building AI Since 2020",
      vi: "Về AISys: Đội kỹ sư nhỏ làm AI ứng dụng từ năm 2020 | AISys",
    },
    description: {
      en: "AISys is an AI services company founded in 2020, focused on computer vision and AI agents. An in-house engineering team you talk to directly.",
      vi: "AISys là công ty dịch vụ AI thành lập năm 2020, tập trung vào thị giác máy tính và AI agent. Đội kỹ sư in-house, trao đổi trực tiếp, không qua trung gian.",
    },
  },
  // /blog = trang tổng hợp: bài của AISys (nổi bật) + danh sách bài đọc từ nguồn ngoài.
  // /blog/posts = kho lưu trữ toàn bộ bài của AISys (tìm kiếm, lọc, phân trang). Title/description hai trang phải khác nhau.
  blog: {
    title: {
      en: "AI Blog: Reading List on Agents, Security and SEO | AISys",
      vi: "Blog AI: Danh sách bài đọc về Agent, Bảo mật, SEO | AISys",
    },
    description: {
      en: "Fresh posts on AI agents, software development, AI security and SEO, collected from OpenAI, Google, Hugging Face, GitHub, OWASP and other trusted sources.",
      vi: "Bài mới về AI agent, phát triển phần mềm, bảo mật AI và SEO, tổng hợp từ OpenAI, Google, Hugging Face, GitHub, OWASP và các nguồn uy tín khác.",
    },
  },
  contact: {
    title: {
      en: "Contact AISys: Talk to an Engineer, Reply in 24 Hours",
      vi: "Liên hệ AISys: Trao đổi với kỹ sư, phản hồi trong 24 giờ",
    },
    description: {
      en: "Tell AISys about your problem. Engineers read every request themselves and reply within 24 business hours, with a free 60-minute call to check the fit.",
      vi: "Kể cho AISys nghe bài toán của bạn. Kỹ sư đọc trực tiếp từng yêu cầu và trả lời trong 24 giờ làm việc, kèm buổi gọi 60 phút miễn phí để xem có hợp không.",
    },
  },
  privacy: {
    title: {
      en: "Privacy Policy: What aisys.vn Collects and Why | AISys",
      vi: "Chính sách bảo mật: aisys.vn thu thập gì, để làm gì",
    },
    description: {
      en: "What aisys.vn collects, what it is used for, who else sees it, and what rights you have over your data. Plain language, no more and no less than we do.",
      vi: "Website aisys.vn thu thập gì, dùng vào việc gì, ai khác nhìn thấy và bạn có quyền gì với dữ liệu của mình. Viết rõ ràng, đúng với những gì chúng tôi làm.",
    },
  },
} satisfies Record<string, Meta>;

export const solutionMeta: Record<ProductSlug, Meta> = {
  "ai-agents": {
    title: {
      en: "Enterprise AI Agents Development: Automate Tasks 24/7 | AISys",
      vi: "Phát triển AI Agent doanh nghiệp: Tự động hoá 24/7 | AISys",
    },
    description: {
      en: "AI agent development company: enterprise AI agents development on Nexa, running business tasks 24/7, wired into your CRM, ERP and docs, with approvals.",
      vi: "Công ty phát triển AI agent doanh nghiệp trên nền tảng Nexa: tự động hoá nghiệp vụ 24/7, nối vào CRM, ERP, tài liệu, có bước duyệt và kiểm soát chi phí.",
    },
  },
  "software-factory": {
    title: {
      en: "AI Software Factory Development Services | AISys",
      vi: "Dịch vụ phát triển AI Software Factory | AISys",
    },
    description: {
      en: "AI software factory development services: a role-based AI agent team (CTO, BA, Dev, QA, DevOps) in your GitHub repo, signed off by AISys engineers.",
      vi: "Dịch vụ phát triển AI software factory của AISys: đội AI Agent theo vai trò (CTO, BA, Dev, QA, DevOps) làm ngay trên GitHub của bạn, kỹ sư AISys nghiệm thu từng bước.",
    },
  },
  "ai-security": {
    title: {
      en: "AI Penetration Testing Services & LLM Red Teaming | AISys",
      vi: "Pentest AI & Red teaming LLM: Kiểm thử bảo mật AI | AISys",
    },
    description: {
      en: "AI agent security testing and LLM red teaming for chatbots and agents, plus AI penetration testing services for web apps and APIs. A human approves risky commands.",
      vi: "Kiểm thử bảo mật AI agent và red teaming LLM cho chatbot, agent trước go-live, kèm pentest web, API, hạ tầng bằng AI có người duyệt từng lệnh rủi ro.",
    },
  },
  // TO CONFIRM: từ khoá "EU AI Act compliance for AI agents" (informational, chưa có trang đích). Repo không có thông tin về việc AISys tư vấn/đối chiếu EU AI Act (phạm vi, ai chịu trách nhiệm, tài liệu nguồn) nên chưa dựng bài/trang và chưa nhắc "EU AI Act" trong nội dung. Cần: xác nhận phạm vi dịch vụ + nguồn pháp lý trích dẫn rồi mới viết bài blog hoặc trang riêng.
  // TO CONFIRM: từ khoá "AI SEO agency Europe" (Create dedicated page) cần xác nhận AISys có phục vụ thị trường châu Âu, văn phòng/khách hàng/ngôn ngữ ở châu Âu không. Repo không có thông tin này nên chưa tạo trang riêng và chưa nhắc "Europe" trong nội dung.
  "ai-seo": {
    title: {
      en: "AI SEO Agent: AI SEO Services That Work Every Day | AISys",
      vi: "AI SEO agent: Dịch vụ AI SEO làm việc mỗi ngày | AISys",
    },
    description: {
      en: "An AI SEO agent that finds opportunities in Search Console, writes articles through a Quality Gate, publishes to your CMS and guards your rankings every day.",
      vi: "Dịch vụ AI SEO agent của AISys: tìm cơ hội từ Search Console, viết bài qua Quality Gate, đăng lên CMS của bạn và bảo vệ thứ hạng từ khoá mỗi ngày.",
    },
  },
};

export const ogImageAlt: L10n = {
  en: "AISys — AI Engineering & Security Ecosystem",
  vi: "AISys — Hệ sinh thái kỹ thuật và bảo mật AI: Software Factory, Enterprise AI Agents, AI Security, AI SEO",
};
