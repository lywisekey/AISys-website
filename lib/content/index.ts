import type { Locale } from "@/lib/i18n";
import * as companyEn from "./company.en";
import * as companyVi from "./company.vi";
import * as servicesEn from "./services.en";
import * as servicesVi from "./services.vi";

/**
 * Nội dung theo ngôn ngữ. Mỗi ngôn ngữ có một file riêng cùng cấu trúc:
 *   services.{en,vi}.ts  — 4 giải pháp (pillars) + "bắt đầu từ vấn đề"
 *   company.{en,vi}.ts   — số liệu, nguyên tắc, đội ngũ, cách hợp tác, quy trình
 */
const services = { en: servicesEn, vi: servicesVi } as const;
const company = { en: companyEn, vi: companyVi } as const;

export type { Pillar } from "./services.vi";

export const getPillars = (lang: Locale) => services[lang].pillars;
export const getPillar = (lang: Locale, slug: string) => services[lang].pillars.find((p) => p.slug === slug);
export const getProblemSolutions = (lang: Locale) => services[lang].problemSolutions;
export const getCompany = (lang: Locale) => company[lang];
