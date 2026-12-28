"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { useHref, useLang } from "@/components/I18nProvider";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/ui/primitives";
import type { Locale } from "@/lib/i18n";
import { CONSENT_EVENT } from "@/lib/analytics";
import { products, routes, siteConfig } from "@/lib/site";

type Column = { title: string; links: { label: string; href: string }[] };

const T = {
  en: {
    solutions: "Solutions",
    overview: "Solutions overview",
    company: "Company",
    howWeWork: "Services",
    about: "About",
    blog: "Blog",
    contact: "Contact",
    resources: "Resources",
    aiReading: "AI reading list",
    privacy: "Privacy policy",
    security: "Security & data protection",
    cookies: "Cookie settings",
  },
  vi: {
    solutions: "Giải pháp",
    overview: "Tổng quan giải pháp",
    company: "Công ty",
    howWeWork: "Dịch vụ",
    about: "About Us",
    blog: "Blog",
    contact: "Liên hệ",
    resources: "Tài nguyên",
    aiReading: "Blog AI tổng hợp",
    privacy: "Chính sách bảo mật",
    security: "Bảo mật & dữ liệu",
    cookies: "Cài đặt cookie",
  },
};

function columns(lang: Locale): Column[] {
  const t = T[lang];
  return [
    {
      title: t.solutions,
      links: [{ label: t.overview, href: routes.solutions }, ...products.map((p) => ({ label: p.name, href: p.href }))],
    },
    {
      title: t.company,
      links: [
        { label: t.howWeWork, href: routes.services },
        { label: t.about, href: routes.about },
        { label: t.blog, href: routes.blog },
        { label: t.contact, href: routes.contact },
      ],
    },
    {
      title: t.resources,
      links: [
        { label: t.aiReading, href: routes.blog },
        { label: t.security, href: routes.security },
        { label: t.privacy, href: routes.privacy },
      ],
    },
  ];
}

export function SiteFooter() {
  const lang = useLang();
  const href = useHref();

  return (
    <footer className="border-t border-line">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted">{siteConfig.description[lang]}</p>
            <a href={`mailto:${siteConfig.contactEmail}`} className="mt-4 inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
              <Mail className="size-4" /> {siteConfig.contactEmail}
            </a>
          </div>
          {columns(lang).map((col) => (
            <div key={col.title}>
              <p className="text-sm font-medium text-fg">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={href(l.href)} className="text-sm text-muted transition-colors hover:text-fg">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-subtle sm:flex-row sm:items-center">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name}, {lang === "vi" ? "thương hiệu của" : "a brand of"} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => window.dispatchEvent(new Event(CONSENT_EVENT))} className="hover:text-fg">
              {T[lang].cookies}
            </button>
            <Link href={href(routes.privacy)} className="hover:text-fg">
              {T[lang].privacy}
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
