import { notFound } from "next/navigation";
import { lang as rootLang } from "next/root-params";
import { isLocale, type Locale } from "./index";

/** Ngôn ngữ của request hiện tại (Server Components). */
export async function getLang(): Promise<Locale> {
  const l = await rootLang();
  if (!isLocale(l)) notFound();
  return l;
}
