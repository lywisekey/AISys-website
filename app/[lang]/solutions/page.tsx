import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Lead, PageShell } from "@/components/PageShell";
import { BookingLink, Reveal } from "@/components/ui/primitives";
import { buttonStyles } from "@/components/ui/styles";
import { ArchitectureDiagram } from "@/components/visuals/ArchitectureDiagram";
import { Spotlight } from "@/components/visuals/solutions/Spotlights";
import { getPillar } from "@/lib/content";
import { alternatesFor, localizePath } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { pageTitles } from "@/lib/seo";
import { products, routes } from "@/lib/site";
import { cn } from "@/lib/utils";

const T = {
  en: {
    metaDesc:
      "AISys's four solutions: Enterprise AI Agents, Software Factory, AI Security and AI SEO — each one a system running in production every day.",
    title: "Four solutions, one platform",
    description:
      "Each solution is a system we use ourselves every day. Software Factory builds the software, AI Agents take on repetitive work, AI Security tests before launch, AI SEO brings customers in.",
    contact: "Contact",
    howWeWork: "How we work",
    details: "See details & walkthrough",
    knowTitle: "Know what you need?",
    knowSub: "See our three ways of working together and the process from the first 60-minute call to handover.",
    knowCta: "How to work with AISys",
  },
  vi: {
    metaDesc:
      "Bốn giải pháp của AISys: Enterprise AI Agents, Software Factory, AI Security và AI SEO — mỗi giải pháp là một hệ thống đang chạy thật mỗi ngày.",
    title: "Bốn giải pháp, một nền tảng",
    description:
      "Mỗi giải pháp là một hệ thống chúng tôi đang tự dùng mỗi ngày. Software Factory làm ra phần mềm, AI Agents gánh việc lặp lại, AI Security kiểm tra trước khi ra thực tế, AI SEO mang khách hàng tới.",
    contact: "Liên hệ",
    howWeWork: "Cách hợp tác",
    details: "Xem chi tiết & mô phỏng",
    knowTitle: "Đã biết mình cần gì?",
    knowSub: "Xem ba cách hợp tác và quy trình từ buổi đầu 60 phút đến bàn giao.",
    knowCta: "Cách hợp tác với AISys",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: pageTitles.solutions[lang], description: T[lang].metaDesc, alternates: alternatesFor(lang, routes.solutions) };
}

/** Solutions = "AISys làm được gì". Cách hợp tác & quy trình nằm ở /services. */
export default async function SolutionsPage() {
  const lang = await getLang();
  const t = T[lang];
  return (
    <PageShell
      eyebrow="Solutions"
      title={t.title}
      description={t.description}
      align="center"
    >
      <Reveal className="flex flex-wrap items-center justify-center gap-3">
        <BookingLink className={buttonStyles.primary}>
          {t.contact} <ArrowRight className="size-4" />
        </BookingLink>
        <Link href={localizePath(lang, routes.services)} className={buttonStyles.ghost}>
          {t.howWeWork}
        </Link>
      </Reveal>

      <Reveal className="mx-auto mt-16 max-w-4xl">
        <ArchitectureDiagram />
      </Reveal>

      <div className="mt-24 space-y-28">
        {products.map((prod, i) => {
          const p = getPillar(lang, prod.slug);
          if (!p) return null;
          return (
            <section key={prod.slug} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <Reveal className={cn(i % 2 === 1 && "md:order-2")}>
                <p className="font-mono text-xs" style={{ color: prod.tint }}>
                  {String(i + 1).padStart(2, "0")} · {prod.label}
                </p>
                <h2 className="mt-3 flex items-center gap-3 text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
                  <prod.icon className="size-7 shrink-0" style={{ color: prod.tint }} />
                  {prod.name}
                </h2>
                <Lead text={p.summary} className="mt-4 text-[15px] leading-relaxed" />
                <ul className="mt-6 space-y-2">
                  {p.capabilities.slice(0, 4).map((c) => (
                    <li key={c.title} className="flex gap-2 text-sm text-fg/85">
                      <Check className="mt-0.5 size-4 shrink-0" style={{ color: prod.tint }} />
                      {c.title}
                    </li>
                  ))}
                </ul>
                <Link href={localizePath(lang, prod.href)} className="group mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-fg">
                  {t.details} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
              <Reveal delay={0.08}>
                <Spotlight slug={prod.slug} index={1} tint={prod.tint} />
              </Reveal>
            </section>
          );
        })}
      </div>

      <Reveal className="mt-28 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-fg">{t.knowTitle}</h2>
          <p className="mt-2 text-[15px] text-muted">{t.knowSub}</p>
        </div>
        <Link href={localizePath(lang, routes.services)} className={cn(buttonStyles.secondary, "group shrink-0")}>
          {t.knowCta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </Reveal>
    </PageShell>
  );
}
