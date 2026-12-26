import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Lead, PageShell } from "@/components/PageShell";
import { BookingLink, Reveal } from "@/components/ui/primitives";
import { buttonStyles } from "@/components/ui/styles";
import { ArchitectureDiagram } from "@/components/visuals/ArchitectureDiagram";
import { Spotlight } from "@/components/visuals/solutions/Spotlights";
import { getPillar } from "@/lib/services";
import { products, routes } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Bốn giải pháp của AISys: Enterprise AI Agents, Software Factory, AI Security và AI SEO — mỗi giải pháp là một hệ thống đang chạy thật mỗi ngày.",
};

/** Solutions = "AISys làm được gì". Cách hợp tác & quy trình nằm ở /services. */
export default function SolutionsPage() {
  return (
    <PageShell
      eyebrow="Solutions"
      title="Bốn giải pháp, một nền tảng"
      description="Mỗi giải pháp là một hệ thống chúng tôi đang tự dùng mỗi ngày. Software Factory làm ra phần mềm, AI Agents gánh việc lặp lại, AI Security kiểm tra trước khi ra thực tế, AI SEO mang khách hàng tới."
      align="center"
      withCta
    >
      <Reveal className="flex flex-wrap items-center justify-center gap-3">
        <BookingLink className={buttonStyles.primary}>
          Đặt lịch tư vấn <ArrowRight className="size-4" />
        </BookingLink>
        <Link href={routes.services} className={buttonStyles.ghost}>
          Cách hợp tác
        </Link>
      </Reveal>

      <Reveal className="mx-auto mt-16 max-w-4xl">
        <ArchitectureDiagram />
      </Reveal>

      <div className="mt-24 space-y-28">
        {products.map((prod, i) => {
          const p = getPillar(prod.slug);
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
                <Link href={prod.href} className="group mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-fg">
                  Xem chi tiết & mô phỏng <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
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
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-fg">Đã biết mình cần gì?</h2>
          <p className="mt-2 text-[15px] text-muted">Xem ba cách hợp tác và quy trình từ buổi đầu 60 phút đến bàn giao.</p>
        </div>
        <Link href={routes.services} className={cn(buttonStyles.secondary, "group shrink-0")}>
          Cách hợp tác với AISys <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </Reveal>
    </PageShell>
  );
}
