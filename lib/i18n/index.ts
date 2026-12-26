/**
 * i18n cơ bản: tiếng Anh mặc định ở đường dẫn gốc (/solutions),
 * tiếng Việt dưới /vi (/vi/solutions). Xem proxy.ts cho phần định tuyến.
 */
export const locales = ["en", "vi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (s: string | undefined | null): s is Locale => !!s && (locales as readonly string[]).includes(s);

/** Bản dịch theo ngôn ngữ, ví dụ `{ en: "...", vi: "..." }`. */
export type L10n<T = string> = Record<Locale, T>;

/** Thêm tiền tố ngôn ngữ cho một đường dẫn nội bộ ("/contact?x=1" → "/vi/contact?x=1"). */
export function localizePath(lang: Locale, path: string): string {
  if (lang === defaultLocale || !path.startsWith("/")) return path;
  return path === "/" ? "/vi" : `/vi${path}`;
}

/** Bỏ tiền tố ngôn ngữ khỏi pathname ("/vi/blog" → "/blog"). */
export function stripLocale(pathname: string): string {
  const m = pathname.match(/^\/(en|vi)(?=\/|$)/);
  return m ? pathname.slice(m[0].length) || "/" : pathname;
}

/** `alternates` cho metadata: canonical theo ngôn ngữ hiện tại + hreflang. */
export function alternatesFor(lang: Locale, path: string) {
  return {
    canonical: localizePath(lang, path),
    languages: { en: path, vi: localizePath("vi", path), "x-default": path },
  };
}

export const ogLocale: L10n = { en: "en_US", vi: "vi_VN" };
export const dateLocale: L10n = { en: "en-GB", vi: "vi-VN" };
