"use client";

import { createContext, useCallback, useContext, type ReactNode } from "react";
import { defaultLocale, localizePath, type Locale } from "@/lib/i18n";

const LangContext = createContext<Locale>(defaultLocale);

export function I18nProvider({ lang, children }: { lang: Locale; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

/** Ngôn ngữ hiện tại (Client Components). */
export const useLang = () => useContext(LangContext);

/** Hàm thêm tiền tố ngôn ngữ cho link nội bộ. */
export function useHref() {
  const lang = useLang();
  return useCallback((path: string) => localizePath(lang, path), [lang]);
}
