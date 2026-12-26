import { localizePath, type Locale } from "@/lib/i18n";
import { routes, siteConfig, type Product } from "@/lib/site";

const abs = (lang: Locale, path: string) => {
  const p = localizePath(lang, path);
  return `${siteConfig.url}${p === "/" ? "" : p}`;
};

/** Tên hiển thị trong BreadcrumbList. */
export const crumbNames = {
  home: { en: "Home", vi: "Trang chủ" },
  solutions: { en: "Solutions", vi: "Giải pháp" },
  services: { en: "Services", vi: "Dịch vụ" },
  about: { en: "About Us", vi: "Về chúng tôi" },
  blog: { en: "Blog", vi: "Blog" },
  contact: { en: "Contact", vi: "Liên hệ" },
  privacy: { en: "Privacy policy", vi: "Chính sách bảo mật" },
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
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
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
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };
}
