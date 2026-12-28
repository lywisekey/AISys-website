import { localizePath, type Locale } from "@/lib/i18n";
import { routes, siteConfig, type Product } from "@/lib/site";
import { teamPhotos, teamProfiles } from "@/lib/media";
import type { TeamMember } from "@/lib/content/company.vi";

const abs = (lang: Locale, path: string) => {
  const p = localizePath(lang, path);
  return `${siteConfig.url}${p === "/" ? "" : p}`;
};

/** @id chung của Organization (khai báo đầy đủ ở layout) để các schema khác tham chiếu tới cùng một thực thể. */
export const ORG_ID = `${siteConfig.url}/#organization`;

/** Tham chiếu ngắn tới Organization AISys. */
export const orgRef = () => ({ "@type": "Organization", "@id": ORG_ID, name: siteConfig.name, url: siteConfig.url });

/** @id ổn định cho mỗi thành viên đội ngũ (neo trên trang About EN). */
export const personId = (name: string) => `${siteConfig.url}${routes.about}#${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

/**
 * Person cho thành viên đội ngũ (dữ liệu từ lib/content/company.*.ts và ảnh ở lib/media.ts).
 * TO CONFIRM: hồ sơ LinkedIn/GitHub của Dong Man và Tien Hoang để thêm vào teamProfiles (lib/media.ts).
 */
export function personJsonLd(lang: Locale, m: TeamMember) {
  const photo = teamPhotos[m.name];
  const profiles = teamProfiles[m.name];
  return {
    "@type": "Person",
    "@id": personId(m.name),
    name: m.name,
    jobTitle: m.role,
    description: m.bio,
    // neo tới thẻ của người đó trên trang About (chưa có trang riêng cho từng người)
    url: `${abs(lang, routes.about)}#${personId(m.name).split("#")[1]}`,
    ...(photo ? { image: `${siteConfig.url}${photo}` } : {}),
    ...(profiles?.length ? { sameAs: profiles } : {}),
    worksFor: orgRef(),
  };
}

/** Tên hiển thị trong BreadcrumbList. */
export const crumbNames = {
  home: { en: "Home", vi: "Trang chủ" },
  solutions: { en: "Solutions", vi: "Giải pháp" },
  services: { en: "Services", vi: "Dịch vụ" },
  about: { en: "About Us", vi: "Về chúng tôi" },
  blog: { en: "Blog", vi: "Blog" },
  contact: { en: "Contact", vi: "Liên hệ" },
  privacy: { en: "Privacy policy", vi: "Chính sách bảo mật" },
  security: { en: "Security & data protection", vi: "Bảo mật & bảo vệ dữ liệu" },
} as const;

export type Crumb = { name: string; path: string };

/** BreadcrumbList: Home → ...crumbs. */
export function breadcrumbJsonLd(lang: Locale, crumbs: Crumb[]) {
  const items = [{ name: crumbNames.home[lang], path: routes.home }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(lang, c.path) })),
  };
}

/** WebSite (không khai báo SearchAction vì site chưa có tìm kiếm). */
export function websiteJsonLd(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: lang === "vi" ? "vi-VN" : "en",
    description: siteConfig.description[lang],
    publisher: orgRef(),
  };
}

/** Service cho 4 trang giải pháp; chỉ dùng nội dung có sẵn trong repo (không giá, không khu vực). */
export function serviceJsonLd(lang: Locale, product: Product, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: product.name,
    serviceType: product.subtitle.en,
    description,
    url: abs(lang, routes.solution(product.slug)),
    inLanguage: lang === "vi" ? "vi-VN" : "en",
    provider: orgRef(),
  };
}
