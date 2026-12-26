import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { Lead, PageShell } from "@/components/PageShell";
import { SolutionScene } from "@/components/visuals/solutions/SolutionScene";
import { Spotlight } from "@/components/visuals/solutions/Spotlights";
import { TiltStage } from "@/components/visuals/solutions/TiltStage";
import { BookingLink, Reveal, SpotlightCard } from "@/components/ui/primitives";
import { buttonStyles } from "@/components/ui/styles";
import { getPillar } from "@/lib/services";
import { getProduct, products, routes } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  const pillar = getPillar(slug);
  return product && pillar ? { title: product.name, description: pillar.intro } : { title: "Solutions" };
}

function SectionTitle({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return (
    <Reveal className="max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-soft">{eyebrow}</p>
      <h2 className="mt-4 text-2xl font-semibold tracking-heading text-fg sm:text-3xl">{title}</h2>
      {note && <p className="mt-3 text-sm leading-relaxed text-muted">{note}</p>}
    </Reveal>
  );
}

/** Đọc `params` bên trong <Suspense> để App Shell dùng chung cho mọi link (Instant Navigations). */
export default function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <SolutionContent params={params} />
    </Suspense>
  );
}

async function SolutionContent({ params }: { params: PageProps<"/solutions/[slug]">["params"] }) {
  const { slug } = await params;
  const product = getProduct(slug);
  const p = getPillar(slug);
  if (!product || !p) notFound();

  const others = products.filter((x) => x.slug !== product.slug);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <PageShell eyebrow={`${product.name} · ${product.label}`} title={p.headline} description={p.summary} align="center">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* actions */}
      <Reveal className="flex flex-wrap items-center justify-center gap-3">
        <BookingLink topic={product.name} className={buttonStyles.primary}>
          {p.cta} <ArrowRight className="size-4" />
        </BookingLink>
        <Link href={routes.solutions} className={buttonStyles.ghost}>
          Xem tất cả giải pháp
        </Link>
      </Reveal>

      {/* live scene, tilted hero */}
      <section className="mt-16 sm:mt-20">
        <TiltStage>
          <SolutionScene slug={product.slug} tint={product.tint} />
        </TiltStage>
        <p className="mt-5 text-center text-sm text-muted">
          <span className="text-fg">{p.sceneTitle}.</span> Mô phỏng với dữ liệu minh hoạ, rê chuột để tạm dừng.
        </p>
        <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-2">
          {p.includes.map((i) => (
            <span key={i} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
              {i}
            </span>
          ))}
        </div>
      </section>

      {/* problems */}
      <section className="mt-32 grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">Bạn đang gặp chuyện này?</h2>
          <Lead
            text="Đây là những lý do khách hàng hay tìm tới chúng tôi. Thấy mình trong đó thì mình đã có sẵn cách bắt đầu."
            className="mt-4 text-[15px] leading-relaxed"
          />
        </Reveal>
        <div className="grid gap-x-10 sm:grid-cols-2">
          {p.problems.map((x, i) => (
            <Reveal key={x.title} delay={(i % 2) * 0.06} className="border-t border-line pb-8 pt-5">
              <h3 className="font-medium text-fg">{x.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{x.answer}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* capabilities */}
      <section className="mt-32">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">{product.name} làm được gì</h2>
          <Lead text={p.intro} className="mt-4 text-[15px] leading-relaxed" />
        </Reveal>
        <div className="mt-12 grid md:grid-cols-2 md:divide-x md:divide-line">
          {p.capabilities.slice(0, 2).map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08} className={i === 0 ? "pb-10 md:pr-10" : "pb-10 md:pl-10"}>
              <Spotlight slug={product.slug} index={i as 0 | 1} tint={product.tint} />
              <h3 className="mt-6 font-medium text-fg">{c.title}</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{c.description}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {p.capabilities.slice(2).map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.06} className="border-t border-line pb-8 pt-5">
              <h3 className="flex items-baseline gap-2.5 font-medium text-fg">
                <span className="font-mono text-xs" style={{ color: product.tint }}>
                  {String(i + 3).padStart(2, "0")}
                </span>
                {c.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* value */}
      <section className="mt-32">
        <SectionTitle eyebrow="Kết quả" title="Điều bạn nhận được" />
        <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {p.value.map((v) => (
            <li key={v} className="flex gap-3 bg-surface p-6 text-sm font-medium leading-relaxed text-fg">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-success text-bg">
                <Check className="size-3" strokeWidth={3} />
              </span>
              {v}
            </li>
          ))}
        </ul>
      </section>

      {/* approach */}
      <section className="mt-32">
        <SectionTitle
          eyebrow="Triển khai"
          title="Chúng tôi triển khai thế nào"
          note="Phần kỹ thuật khi làm cùng nhau. Còn chuyện gặp gỡ, báo giá và bàn giao, bạn xem ở trang Services."
        />
        <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {p.approach.map((a, i) => (
            <li key={a.title} className="bg-surface p-6">
              <span
                className="flex size-8 items-center justify-center rounded-lg font-mono text-xs font-semibold text-white"
                style={{ backgroundColor: product.tint }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-semibold text-fg">{a.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{a.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* tech */}
      <section className="mt-32">
        <SectionTitle
          eyebrow="Công nghệ"
          title="Công nghệ bên dưới"
          note="Chọn theo hệ thống bạn đang có và đội sẽ vận hành nó, không bắt bạn đổi theo chúng tôi."
        />
        <div className="mt-10 divide-y divide-line rounded-2xl border border-line bg-surface">
          {p.tech.map((t) => (
            <div key={t.group} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
              <p className="w-36 shrink-0 font-mono text-xs uppercase tracking-wider text-subtle">{t.group}</p>
              <ul className="flex flex-wrap gap-2">
                {t.items.map((it) => (
                  <li key={it} className="rounded-md border border-line bg-ink/[0.03] px-2.5 py-1 text-sm text-fg">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* faq */}
      <section className="mt-32 grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">Câu hỏi thường gặp</h2>
          <p className="mt-3 text-[15px] text-muted">Những câu khách hàng hay hỏi về {product.name}.</p>
        </Reveal>
        <div className="divide-y divide-line border-y border-line">
          {p.faq.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-medium text-fg [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronRight className="size-4 shrink-0 text-subtle transition-transform duration-200 group-open:rotate-90" />
              </summary>
              <p className="max-w-2xl pb-5 text-sm leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* other pillars */}
      <section className="mt-32">
        <SectionTitle
          eyebrow="Dùng cùng nhau"
          title={`Thường đi cùng ${product.name}`}
          note="Các giải pháp của AISys dùng chung một nền tảng, nên ghép lại với nhau rất nhẹ nhàng."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={o.href} className="group flex">
              <SpotlightCard className="flex w-full flex-col p-6">
                <o.icon className="size-5" style={{ color: o.tint }} />
                <h3 className="mt-4 font-semibold text-fg">{o.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{o.short}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-fg">
                  Xem chi tiết <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </SpotlightCard>
            </Link>
          ))}
        </div>
      </section>

      <Reveal className="mt-16 rounded-2xl border border-line bg-surface p-6 text-sm text-muted">
        <span className="font-medium text-fg">{p.cta}.</span> {p.ctaNote}
      </Reveal>
    </PageShell>
  );
}
