import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Lead, PageShell } from "@/components/PageShell";
import { BookingLink, Reveal } from "@/components/ui/primitives";
import { buttonStyles } from "@/components/ui/styles";
import { engagements, fitCases, processSteps } from "@/lib/company";
import { problemSolutions } from "@/lib/services";
import { getProduct, products, routes } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Cách làm việc với AISys: Khảo sát & Đề xuất, Dự án trọn gói hoặc Kỹ sư theo tháng — báo giá theo phạm vi, quy trình hợp tác rõ ràng từ buổi đầu 60 phút đến bàn giao.",
};

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">{children}</h2>;
}

/** Services = "làm việc với AISys thế nào". Nội dung "làm được gì" nằm ở /solutions. */
export default function ServicesPage() {
  return (
    <PageShell
      eyebrow="Services"
      title="Làm việc với AISys"
      description="Bắt đầu nhỏ, trả tiền theo phạm vi rõ ràng. Một buổi 60 phút để biết có hợp nhau không, sau đó chọn cách hợp tác phù hợp với đội và ngân sách của bạn."
      align="center"
    >
      <Reveal className="flex flex-wrap items-center justify-center gap-3">
        <BookingLink className={buttonStyles.primary}>
          Liên hệ đặt buổi 60 phút <ArrowRight className="size-4" />
        </BookingLink>
        <Link href={routes.solutions} className={buttonStyles.ghost}>
          Xem 4 giải pháp
        </Link>
      </Reveal>

      {/* ───────── Engagement models ───────── */}
      <section className="mt-24">
        <Reveal className="max-w-2xl">
          <H2>Ba cách hợp tác</H2>
          <Lead
            text="Không có gói cố định, báo giá theo phạm vi. Bạn có thể bắt đầu bằng khảo sát rồi mới quyết định làm trọn gói hay ghép kỹ sư vào đội."
            className="mt-4 text-[15px] leading-relaxed"
          />
        </Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {engagements.map((e, i) => (
            <Reveal key={e.name} delay={i * 0.06} className="flex">
              <div
                className={cn(
                  "relative flex w-full flex-col rounded-2xl border p-6 sm:p-7",
                  e.featured ? "border-accent bg-accent/[0.05]" : "border-line bg-surface",
                )}
              >
                {e.featured && (
                  <span className="absolute right-5 top-5 rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
                    Phổ biến nhất
                  </span>
                )}
                <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">{e.meta}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-fg">{e.name}</h3>
                <ul className="mt-6 space-y-3">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent-soft" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <BookingLink topic={e.name} className={cn(e.featured ? buttonStyles.primary : buttonStyles.secondary, "w-full")}>{e.cta}</BookingLink>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── Start from the problem → route to a pillar ───────── */}
      <section className="mt-32 grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <Reveal>
          <H2>Chưa biết bắt đầu từ đâu?</H2>
          <Lead
            text="Chọn vấn đề giống bạn nhất. Mỗi vấn đề dẫn tới đúng giải pháp, nơi có mô tả chi tiết và mô phỏng cách nó vận hành."
            className="mt-4 text-[15px] leading-relaxed"
          />
        </Reveal>
        <ul className="divide-y divide-line border-y border-line">
          {problemSolutions.map((x) => (
            <li key={x.title} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:gap-6">
              <div className="min-w-0 flex-1">
                <h3 className="font-medium text-fg">{x.title}</h3>
                <p className="mt-1 text-sm text-muted">{x.description}</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                {x.pillars.map((slug) => {
                  const prod = getProduct(slug);
                  if (!prod) return null;
                  return (
                    <Link
                      key={slug}
                      href={prod.href}
                      className="group inline-flex items-center gap-1.5 rounded-md border border-line px-2 py-1 text-xs text-muted transition-colors hover:border-line-strong hover:text-fg"
                    >
                      <prod.icon className="size-3" style={{ color: prod.tint }} />
                      {prod.name}
                      <ArrowUpRight className="size-3 opacity-50 transition-opacity group-hover:opacity-100" />
                    </Link>
                  );
                })}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── Who we fit ───────── */}
      <section className="mt-32">
        <Reveal className="max-w-2xl">
          <H2>15 phút là biết có hợp nhau không</H2>
        </Reveal>
        <div className="mt-10 grid gap-x-10 sm:grid-cols-2">
          {fitCases.map((f, i) => (
            <Reveal key={f.title} delay={(i % 2) * 0.06} className="flex gap-4 border-t border-line pb-8 pt-5">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success text-bg">
                <Check className="size-3" strokeWidth={3} />
              </span>
              <div>
                <h3 className="font-medium text-fg">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── Process ───────── */}
      <section className="mt-28">
        <Reveal className="max-w-2xl">
          <H2>Quy trình hợp tác</H2>
          <Lead
            text="Từ buổi đầu 60 phút đến bàn giao. Áp dụng chung cho mọi giải pháp; các bước kỹ thuật riêng của từng giải pháp nằm trên trang chi tiết của nó."
            className="mt-4 text-[15px] leading-relaxed"
          />
        </Reveal>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((s, i) => (
            <li key={s.title} className="bg-surface p-6 transition-colors hover:bg-surface-2">
              <span className="font-mono text-xs text-accent-soft">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-medium text-fg">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────── Pillar strip ───────── */}
      <Reveal className="mt-24 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {products.map((prod) => (
          <Link key={prod.slug} href={prod.href} className="group flex items-center gap-3 bg-surface px-5 py-4 transition-colors hover:bg-surface-2">
            <prod.icon className="size-4 shrink-0" style={{ color: prod.tint }} />
            <span className="text-sm font-medium text-fg">{prod.name}</span>
            <ArrowRight className="ml-auto size-3.5 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-fg" />
          </Link>
        ))}
      </Reveal>
    </PageShell>
  );
}
