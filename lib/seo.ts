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
      en: "Four AISys solutions, each running in production every day: Enterprise AI Agents, Software Factory, AI Security and AI SEO, from one in-house team.",
      vi: "Bốn giải pháp của AISys, mỗi giải pháp là một hệ thống đang chạy thật mỗi ngày: Enterprise AI Agents, Software Factory, AI Security và AI SEO.",
    },
  },
  // TO CONFIRM: từ khoá "offshore AI engineers Vietnam" cần xác nhận đội kỹ sư làm việc từ Việt Nam, có nhận khách nước ngoài theo mô hình offshore không (múi giờ, hợp đồng, thị trường phục vụ). Repo chỉ có dấu hiệu gián tiếp (tên miền .vn, Luật bảo vệ dữ liệu cá nhân của Việt Nam trong trang Privacy) nên chưa đưa "offshore"/"Vietnam" vào nội dung.
  // TO CONFIRM: "dedicated AI engineering team Vietnam" — đội kỹ sư làm việc ở đâu, múi giờ nào, trùng giờ làm việc với khách ra sao. Trang công ty ghi địa chỉ Linkosys ở Mỹ, không ghi vị trí đội kỹ sư, nên chưa đưa "Vietnam" vào nội dung.
  services: {
    title: {
      en: "Dedicated AI Engineering Team: Hire LLM Engineers | AISys",
      vi: "Đội kỹ sư AI riêng: Thuê kỹ sư LLM theo tháng | AISys",
    },
    description: {
      en: "Hire LLM engineers monthly as a dedicated AI engineering team, or take a fixed-scope project. See how AI agent development cost is quoted.",
      vi: "Thuê kỹ sư LLM theo tháng thành đội kỹ sư AI riêng, hoặc làm dự án trọn gói. Xem cách tính chi phí phát triển AI agent và báo giá theo phạm vi.",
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
  // Title ai-agents đã được chủ site duyệt ngày 2026-12-27; không tự đổi lại.
  // TO CONFIRM: "AI agent development company Germany / Netherlands / Poland" — việc cần làm là ngoài site (tạo hồ sơ danh bạ: cần pháp nhân, địa chỉ, người đại diện hồ sơ). Chưa tạo trang quốc gia vì repo không có khách hàng nào ở các nước đó.
  "ai-agents": {
    title: {
      en: "Custom AI Agent Development for Enterprises | AISys",
      vi: "Phát triển AI Agent riêng cho doanh nghiệp | AISys",
    },
    description: {
      en: "AI agent development company: enterprise AI agents development on Nexa, running business tasks 24/7, wired into your CRM, ERP and docs, with approvals.",
      vi: "Công ty phát triển AI agent doanh nghiệp trên nền tảng Nexa: tự động hoá nghiệp vụ 24/7, nối vào CRM, ERP, tài liệu, có bước duyệt và kiểm soát chi phí.",
    },
  },
  "software-factory": {
    title: {
      en: "AI Software Factory: Agents Build, Engineers Approve | AISys",
      vi: "Nhà máy phần mềm AI: Agent làm, kỹ sư nghiệm thu | AISys",
    },
    description: {
      en: "AI software factory development service: AI coding agents work in your new or existing GitHub codebase; AISys engineers review and sign off each step.",
      vi: "Dịch vụ nhà máy phần mềm AI: AI Agent viết code trên codebase GitHub mới hoặc sẵn có của bạn, kỹ sư AISys review và nghiệm thu từng bước.",
    },
  },
  // TO CONFIRM: "AI penetration testing services" — mẫu báo cáo đã ẩn dữ liệu nhạy cảm và chứng chỉ thật của kỹ sư/công ty (nếu có). Repo không có nên trang chưa đăng mẫu và chưa nêu chứng chỉ nào.
  // TO CONFIRM: "LLM red teaming services" / "LLM red teaming EU AI Act" — có tách trang riêng cho red teaming không; hiện đã gộp vào trang này để không tự cạnh tranh từ khoá khi chưa đủ nội dung riêng.
  "ai-security": {
    title: {
      en: "AI Penetration Testing Services & LLM Red Teaming | AISys",
      vi: "Pentest AI & Red teaming LLM: Kiểm thử bảo mật AI | AISys",
    },
    description: {
      en: "LLM red teaming services, AI agent security testing and OWASP LLM Top 10 testing, plus AI penetration testing for web apps and APIs, with human approval.",
      vi: "Red teaming LLM và kiểm thử bảo mật AI agent theo OWASP Top 10 cho LLM trước go-live, kèm pentest web, API, hạ tầng bằng AI có người duyệt lệnh rủi ro.",
    },
  },
  // TO CONFIRM: từ khoá "EU AI Act compliance for AI agents" (informational, chưa có trang đích). Repo không có thông tin về việc AISys tư vấn/đối chiếu EU AI Act (phạm vi, ai chịu trách nhiệm, tài liệu nguồn) nên chưa dựng bài/trang và chưa nhắc "EU AI Act" trong nội dung. Cần: xác nhận phạm vi dịch vụ + nguồn pháp lý trích dẫn rồi mới viết bài blog hoặc trang riêng.
  // TO CONFIRM: từ khoá "AI SEO agency Europe" (Create dedicated page) cần xác nhận AISys có phục vụ thị trường châu Âu, văn phòng/khách hàng/ngôn ngữ ở châu Âu không. Repo không có thông tin này nên chưa tạo trang riêng và chưa nhắc "Europe" trong nội dung.
  // TO CONFIRM: "AI SEO agent service" — case study có số liệu Google Search Console thật (được phép công bố). Repo không có nên chưa nêu số liệu nào.
  "ai-seo": {
    title: {
      en: "AI SEO Services: An SEO Agent That Works Daily | AISys",
      vi: "Dịch vụ AI SEO: SEO agent làm việc mỗi ngày | AISys",
    },
    description: {
      en: "AI SEO agent service for WordPress and custom CMS: Search Console opportunities, a Quality Gate, an approval workflow and daily rank protection.",
      vi: "Dịch vụ AI SEO agent cho WordPress và CMS riêng: cơ hội từ Search Console, Quality Gate, quy trình duyệt và bảo vệ thứ hạng từ khoá mỗi ngày.",
    },
  },
};

export const ogImageAlt: L10n = {
  en: "AISys — AI Engineering & Security Ecosystem",
  vi: "AISys — Hệ sinh thái kỹ thuật và bảo mật AI: Software Factory, Enterprise AI Agents, AI Security, AI SEO",
};
