import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { Lead, PageShell } from "@/components/PageShell";
import { SolutionScene } from "@/components/visuals/solutions/SolutionScene";
import { Spotlight } from "@/components/visuals/solutions/Spotlights";
import { TiltStage } from "@/components/visuals/solutions/TiltStage";
import { BookingLink, Reveal, SpotlightCard } from "@/components/ui/primitives";
import { buttonStyles } from "@/components/ui/styles";
import { formatFeedDate } from "@/components/blog/date";
import { getPillar } from "@/lib/content";
import { getPosts, postDate } from "@/lib/posts";
import { alternatesFor, localizePath } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { crumbNames, serviceJsonLd } from "@/lib/jsonld";
import { solutionMeta } from "@/lib/seo";
import { getProduct, products, routes } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

const T = {
  en: {
    all: "See all solutions",
    sceneNote: "Simulated with sample data; hover to pause.",
    problemsTitle: "Sound familiar?",
    problemsLead: "These are the reasons clients usually come to us. If you see yourself here, we already have a way to start.",
    can: (name: string) => `What ${name} can do`,
    outcomes: "Outcomes",
    outcomesTitle: "What you get",
    delivery: "Delivery",
    deliveryTitle: "How we roll it out",
    deliveryNote: "The technical side of working together. For meetings, quotes and handover, see the Services page.",
    tech: "Technology",
    techTitle: "Under the hood",
    techNote: "Chosen to fit the systems you already have and the team that will run them; we don't make you switch to ours.",
    faqTitle: "Frequently asked questions",
    faqNote: (name: string) => `Questions clients often ask about ${name}.`,
    security: "How we handle your data, code and access",
    together: "Better together",
    togetherTitle: (name: string) => `Often paired with ${name}`,
    togetherNote: "All AISys solutions share one platform, so they combine with very little effort.",
    details: "See details",
    blog: "From the blog",
    blogTitle: (name: string) => `Articles related to ${name}`,
    allPosts: "All posts",
  },
  vi: {
    all: "Xem tất cả giải pháp",
    sceneNote: "Mô phỏng với dữ liệu minh hoạ, rê chuột để tạm dừng.",
    problemsTitle: "Bạn đang gặp chuyện này?",
    problemsLead: "Đây là những lý do khách hàng hay tìm tới chúng tôi. Thấy mình trong đó thì mình đã có sẵn cách bắt đầu.",
    can: (name: string) => `${name} làm được gì`,
    outcomes: "Kết quả",
    outcomesTitle: "Điều bạn nhận được",
    delivery: "Triển khai",
    deliveryTitle: "Chúng tôi triển khai thế nào",
    deliveryNote: "Phần kỹ thuật khi làm cùng nhau. Còn chuyện gặp gỡ, báo giá và bàn giao, bạn xem ở trang Services.",
    tech: "Công nghệ",
    techTitle: "Công nghệ bên dưới",
    techNote: "Chọn theo hệ thống bạn đang có và đội sẽ vận hành nó, không bắt bạn đổi theo chúng tôi.",
    faqTitle: "Câu hỏi thường gặp",
    faqNote: (name: string) => `Những câu khách hàng hay hỏi về ${name}.`,
    security: "Cách chúng tôi xử lý dữ liệu, mã nguồn và quyền truy cập",
    together: "Dùng cùng nhau",
    togetherTitle: (name: string) => `Thường đi cùng ${name}`,
    togetherNote: "Các giải pháp của AISys dùng chung một nền tảng, nên ghép lại với nhau rất nhẹ nhàng.",
    details: "Xem chi tiết",
    blog: "Từ blog",
    blogTitle: (name: string) => `Bài viết liên quan đến ${name}`,
    allPosts: "Tất cả bài viết",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lang = await getLang();
  const product = getProduct(slug);
  const pillar = getPillar(lang, slug);
  return product && pillar
    ? { title: { absolute: solutionMeta[product.slug].title[lang] }, description: solutionMeta[product.slug].description[lang], alternates: alternatesFor(lang, routes.solution(slug)) }
    : { title: "Solutions" };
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

/**
 * Đọc `params` ngay ở page, không bọc <Suspense>: mọi slug đều có trong generateStaticParams nên trang dựng tĩnh trọn vẹn,
 * và <main> nằm thẳng trong HTML thay vì trong <div hidden> chờ JavaScript (audit F2). Slug lạ → notFound().
 * `instant = false`: cả trang phụ thuộc slug nên không có App Shell dùng chung đáng giữ (trước đây chỉ là một khung trống);
 * điều hướng tới trang chờ bản dựng tĩnh của đúng URL thay vì hiện khung trống (Next: instant-shell-url-data).
 */
export const instant = false;

export default async function SolutionPage({ params }: PageProps<"/[lang]/solutions/[slug]">) {
  const { slug } = await params;
  const lang = await getLang();
  const t = T[lang];
  const product = getProduct(slug);
  const p = getPillar(lang, slug);
  if (!product || !p) notFound();

  const others = products.filter((x) => x.slug !== product.slug);
  const related = getPosts().filter((x) => x.topic === product.slug);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <PageShell
      eyebrow={`${product.name} · ${product.label}`}
      title={p.headline}
      description={p.summary}
      align="center"
      crumbs={[
        { name: crumbNames.solutions[lang], path: routes.solutions },
        { name: product.name, path: routes.solution(product.slug) },
      ]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(lang, product, solutionMeta[product.slug].description[lang])) }}
      />

      {/* actions */}
      <Reveal className="flex flex-wrap items-center justify-center gap-3">
        <BookingLink topic={product.name} className={buttonStyles.primary}>
          {p.cta} <ArrowRight className="size-4" />
        </BookingLink>
        <Link href={localizePath(lang, routes.solutions)} className={buttonStyles.ghost}>
          {t.all}
        </Link>
      </Reveal>

      {/* live scene, tilted hero */}
      <section className="mt-16 sm:mt-20">
        <TiltStage>
          <SolutionScene slug={product.slug} tint={product.tint} />
        </TiltStage>
        <p className="mt-5 text-center text-sm text-muted">
          <span className="text-fg">{p.sceneTitle}.</span> {t.sceneNote}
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
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">{t.problemsTitle}</h2>
          <Lead
            text={t.problemsLead}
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
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">{t.can(product.name)}</h2>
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
        <SectionTitle eyebrow={t.outcomes} title={t.outcomesTitle} />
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
          eyebrow={t.delivery}
          title={t.deliveryTitle}
          note={t.deliveryNote}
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
          eyebrow={t.tech}
          title={t.techTitle}
          note={t.techNote}
        />
        <div className="mt-10 divide-y divide-line rounded-2xl border border-line bg-surface">
          {p.tech.map((g) => (
            <div key={g.group} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
              <p className="w-36 shrink-0 font-mono text-xs uppercase tracking-wider text-subtle">{g.group}</p>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((it) => (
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
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">{t.faqTitle}</h2>
          <p className="mt-3 text-[15px] text-muted">{t.faqNote(product.name)}</p>
          <Link
            href={localizePath(lang, routes.security)}
            className="mt-5 inline-flex items-center gap-1.5 text-sm text-fg underline-offset-4 hover:underline"
          >
            {t.security} <ArrowRight className="size-3.5" />
          </Link>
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

      {/* related blog posts (liên kết nội bộ tới bài cùng chủ đề) */}
      {related.length > 0 && (
        <section className="mt-32">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow={t.blog} title={t.blogTitle(product.name)} />
            <Link href={localizePath(lang, routes.posts)} className="text-sm text-muted hover:text-fg hover:underline hover:underline-offset-4">
              {t.allPosts}
            </Link>
          </div>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {related.map((x) => (
              <li key={x.slug}>
                <Link href={localizePath(lang, routes.post(x.slug))} className="group flex items-start justify-between gap-4 py-4">
                  <span>
                    <span className="block font-medium text-fg group-hover:underline group-hover:underline-offset-4">{x[lang].title}</span>
                    <span className="mt-1 block text-xs text-subtle">{formatFeedDate(postDate(x), lang)}</span>
                  </span>
                  <ArrowRight className="mt-1 size-4 shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-fg" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* other pillars */}
      <section className="mt-32">
        <SectionTitle
          eyebrow={t.together}
          title={t.togetherTitle(product.name)}
          note={t.togetherNote}
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={localizePath(lang, o.href)} className="group flex">
              <SpotlightCard className="flex w-full flex-col p-6">
                <o.icon className="size-5" style={{ color: o.tint }} />
                <h3 className="mt-4 font-semibold text-fg">{o.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{o.short[lang]}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-fg">
                  {t.details} <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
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
