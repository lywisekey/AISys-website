import type { L10n } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

/**
 * Tiêu đề & alt ảnh OG theo ngôn ngữ cho 11 trang (home, solutions, 4 giải pháp,
 * services, about, blog, contact, privacy). Phần hậu tố " · AISys" do template ở layout thêm.
 */
export const pageTitles = {
  home: {
    en: `${siteConfig.name} — ${siteConfig.tagline}`,
    vi: `${siteConfig.name} — Hệ sinh thái AI: Kỹ thuật & Bảo mật`,
  },
  solutions: { en: "Solutions", vi: "Giải pháp AI" },
  services: { en: "Services", vi: "Dịch vụ & cách hợp tác" },
  about: { en: "About Us", vi: "Về chúng tôi" },
  blog: { en: "Blog", vi: "Blog: đọc gì về AI hôm nay" },
  contact: { en: "Contact", vi: "Liên hệ" },
  privacy: { en: "Privacy policy", vi: "Chính sách bảo mật" },
} satisfies Record<string, L10n>;

export const ogImageAlt: L10n = {
  en: `${siteConfig.name} — ${siteConfig.tagline}`,
  vi: "AISys — Hệ sinh thái kỹ thuật và bảo mật AI: Software Factory, Enterprise AI Agents, AI Security, AI SEO",
};
