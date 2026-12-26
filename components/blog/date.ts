import { dateLocale, type Locale } from "@/lib/i18n";

const fmt = {
  en: new Intl.DateTimeFormat(dateLocale.en, { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }),
  vi: new Intl.DateTimeFormat(dateLocale.vi, { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }),
};

/** Ngày đăng theo ngôn ngữ; múi giờ cố định nên server và client cho cùng kết quả. */
export const formatFeedDate = (iso: string, lang: Locale) => fmt[lang].format(new Date(iso));
