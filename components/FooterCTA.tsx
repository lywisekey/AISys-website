"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/ui/primitives";
import { products, routes, siteConfig } from "@/lib/site";

const FOOTER_COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Giải pháp",
    links: [{ label: "Tổng quan giải pháp", href: routes.solutions }, ...products.map((p) => ({ label: p.name, href: p.href }))],
  },
  {
    title: "Công ty",
    links: [
      { label: "Cách hợp tác", href: routes.services },
      { label: "About Us", href: routes.about },
      { label: "Blog", href: routes.blog },
      { label: "Liên hệ", href: routes.contact },
    ],
  },
  {
    title: "Tài nguyên",
    links: [
      { label: "Blog AI tổng hợp", href: routes.blog },
      { label: "Chính sách bảo mật", href: routes.privacy },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted">{siteConfig.description}</p>
            <a href={`mailto:${siteConfig.contactEmail}`} className="mt-4 inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
              <Mail className="size-4" /> {siteConfig.contactEmail}
            </a>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-medium text-fg">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-muted transition-colors hover:text-fg">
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
            © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
          <Link href={routes.privacy} className="hover:text-fg">
            Chính sách bảo mật
          </Link>
        </div>
      </Container>
    </footer>
  );
}
