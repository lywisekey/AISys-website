import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Lead, PageShell } from "@/components/PageShell";
import { BookingLink, Reveal } from "@/components/ui/primitives";
import { buttonStyles } from "@/components/ui/styles";
import { getCompany, getProblemSolutions } from "@/lib/content";
import { alternatesFor, localizePath } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { crumbNames, orgRef } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { getProduct, products, routes, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const T = {
  en: {
    title: "Dedicated AI engineering team: hire LLM engineers monthly, or scope a project",
    description:
      "Hire LLM engineers monthly as a dedicated AI engineering team that joins yours (minimum 3 months), or start small with a fixed-scope project and pay for a clearly defined scope. One 60-minute call tells us whether we're a fit; then pick the way of working that suits your team and budget.",
    book: "Book a 60-minute call",
    seeSolutions: "See the 4 solutions",
    modelsTitle: "Three ways to work together",
    modelsLead: "No fixed packages; we quote by scope. You can start with discovery and decide later between a full project or adding engineers to your team.",
    popular: "Most popular",
    costTitle: "AI agent development cost: how we work it out",
    costLead: "There is no fixed price list; we quote by scope. What you pay for depends on how far you have got and which way of working you choose.",
    costItems: [
      { title: "Discovery first", description: "1–2 weeks reviewing your data and systems and assessing feasibility and risk. It ends with a proposed architecture, a delivery plan and a fixed quote for the next phase." },
      { title: "Fixed-scope project", description: "Scope, milestones and cost are agreed up front, with no hidden extras. After the first 60-minute session, the proposal and quote arrive within 5 working days." },
      { title: "Monthly engineers", description: "CV, LLM or MLOps engineers working full-time in your repo and sprints, with a minimum 3-month commitment." },
      { title: "AI model usage", description: "Model costs are tracked per agent and per project with budget caps, so there are no surprise charges." },
    ],
    startTitle: "Not sure where to start?",
    startLead: "Pick the problem that sounds most like yours. Each one leads to the right solution, with a detailed description and a walkthrough of how it works.",
    fitTitle: "15 minutes to know if we're a fit",
    processTitle: "How we work together",
    processLead: "From the first 60-minute call to handover. This applies to every solution; the technical steps for each one are on its own page.",
  },
  vi: {
    title: "Đội kỹ sư AI riêng: thuê kỹ sư LLM theo tháng, hoặc làm dự án trọn gói",
    description:
      "Thuê kỹ sư LLM theo tháng thành đội kỹ sư AI riêng tham gia đội bạn (tối thiểu 3 tháng), hoặc bắt đầu nhỏ với một dự án trọn gói, trả tiền theo phạm vi rõ ràng. Một buổi 60 phút để biết có hợp nhau không, sau đó chọn cách hợp tác phù hợp với đội và ngân sách của bạn.",
    book: "Liên hệ đặt buổi 60 phút",
    seeSolutions: "Xem 4 giải pháp",
    modelsTitle: "Ba cách hợp tác",
    modelsLead: "Không có gói cố định, báo giá theo phạm vi. Bạn có thể bắt đầu bằng khảo sát rồi mới quyết định làm trọn gói hay ghép kỹ sư vào đội.",
    popular: "Phổ biến nhất",
    costTitle: "Chi phí phát triển AI agent: chúng tôi tính thế nào",
    costLead: "Không có bảng giá cố định, chúng tôi báo giá theo phạm vi. Bạn trả cho phần nào tuỳ vào việc bạn đang ở bước nào và chọn cách hợp tác nào.",
    costItems: [
      { title: "Khảo sát trước", description: "1–2 tuần rà soát dữ liệu và hệ thống, đánh giá tính khả thi và rủi ro. Kết thúc bằng đề xuất kiến trúc, kế hoạch triển khai và báo giá cố định cho giai đoạn tiếp theo." },
      { title: "Dự án trọn gói", description: "Phạm vi, mốc bàn giao và chi phí được chốt từ đầu, không phát sinh ngầm. Sau buổi 60 phút đầu tiên, đề xuất và báo giá được gửi trong 5 ngày làm việc." },
      { title: "Kỹ sư theo tháng", description: "Kỹ sư CV, LLM hoặc MLOps làm toàn thời gian trên repo và sprint của bạn, cam kết tối thiểu 3 tháng." },
      { title: "Chi phí model AI", description: "Được theo dõi theo từng agent và từng dự án, có ngân sách giới hạn, nên không có khoản phát sinh bất ngờ." },
    ],
    startTitle: "Chưa biết bắt đầu từ đâu?",
    startLead: "Chọn vấn đề giống bạn nhất. Mỗi vấn đề dẫn tới đúng giải pháp, nơi có mô tả chi tiết và mô phỏng cách nó vận hành.",
    fitTitle: "15 phút là biết có hợp nhau không",
    processTitle: "Quy trình hợp tác",
    processLead: "Từ buổi đầu 60 phút đến bàn giao. Áp dụng chung cho mọi giải pháp; các bước kỹ thuật riêng của từng giải pháp nằm trên trang chi tiết của nó.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: { absolute: pageMeta.services.title[lang] }, description: pageMeta.services.description[lang], alternates: alternatesFor(lang, routes.services) };
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">{children}</h2>;
}

/** Services = "làm việc với AISys thế nào". Nội dung "làm được gì" nằm ở /solutions. */
export default async function ServicesPage() {
  const lang = await getLang();
  const t = T[lang];
  const { engagements, fitCases, processSteps } = getCompany(lang);
  const problemSolutions = getProblemSolutions(lang);
  // Service + 3 Offer lấy đúng từ 3 cách hợp tác hiển thị trên trang (audit F21); không khai báo giá vì trang chưa có.
  const url = `${siteConfig.url}${localizePath(lang, routes.services)}`;
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: pageMeta.services.title[lang].replace(/ \| AISys$/, ""),
    serviceType: lang === "vi" ? "Dịch vụ kỹ thuật AI" : "AI engineering services",
    description: pageMeta.services.description[lang],
    url,
    inLanguage: lang === "vi" ? "vi-VN" : "en",
    provider: orgRef(),
    areaServed: ["Vietnam", "European Union", "United States"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t.modelsTitle,
      itemListElement: engagements.map((e) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: e.name, description: `${e.meta}. ${e.points.join(". ")}.`, provider: orgRef() },
      })),
    },
  };
  return (
    <PageShell
      eyebrow="Services"
      title={t.title}
      description={t.description}
      align="center"
      crumbs={[{ name: crumbNames.services[lang], path: routes.services }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <Reveal className="flex flex-wrap items-center justify-center gap-3">
        <BookingLink className={buttonStyles.primary}>
          {t.book} <ArrowRight className="size-4" />
        </BookingLink>
        <Link href={localizePath(lang, routes.solutions)} className={buttonStyles.ghost}>
          {t.seeSolutions}
        </Link>
      </Reveal>

      {/* ───────── Engagement models ───────── */}
      <section className="mt-24">
        <Reveal className="max-w-2xl">
          <H2>{t.modelsTitle}</H2>
          <Lead
            text={t.modelsLead}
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
                    {t.popular}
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

      {/* ───────── Cost ───────── */}
      {/* TO CONFIRM: khoảng giá thật (khảo sát, dự án trọn gói, kỹ sư theo tháng), đơn vị tiền tệ và ai trả phí model AI — repo chưa có con số nào nên mục này chỉ giải thích cách báo giá. */}
      <section className="mt-28">
        <Reveal className="max-w-2xl">
          <H2>{t.costTitle}</H2>
          <Lead
            text={t.costLead}
            className="mt-4 text-[15px] leading-relaxed"
          />
        </Reveal>
        <div className="mt-10 grid gap-x-10 sm:grid-cols-2">
          {t.costItems.map((c) => (
            <Reveal key={c.title} className="border-t border-line pb-8 pt-5">
              <h3 className="font-medium text-fg">{c.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── Start from the problem → route to a pillar ───────── */}
      <section className="mt-32 grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <Reveal>
          <H2>{t.startTitle}</H2>
          <Lead
            text={t.startLead}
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
                      href={localizePath(lang, prod.href)}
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
          <H2>{t.fitTitle}</H2>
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
          <H2>{t.processTitle}</H2>
          <Lead
            text={t.processLead}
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
          <Link key={prod.slug} href={localizePath(lang, prod.href)} className="group flex items-center gap-3 bg-surface px-5 py-4 transition-colors hover:bg-surface-2">
            <prod.icon className="size-4 shrink-0" style={{ color: prod.tint }} />
            <span className="text-sm font-medium text-fg">{prod.name}</span>
            <ArrowRight className="ml-auto size-3.5 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-fg" />
          </Link>
        ))}
      </Reveal>
    </PageShell>
  );
}
