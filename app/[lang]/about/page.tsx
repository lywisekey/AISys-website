import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { teamPhotos, teamProfiles, toolgoLockup } from "@/lib/media";
import { Reveal, SpotlightCard } from "@/components/ui/primitives";
import { buttonStyles } from "@/components/ui/styles";
import { getCompany } from "@/lib/content";
import { alternatesFor, localizePath } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { crumbNames, personId, personJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { routes, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const S = ({ children }: { children: React.ReactNode }) => <span className="text-fg">{children}</span>;

const T = {
  en: {
    title: "A small engineering team, building applied AI since 2020",
    description:
      "AISys builds, runs and secures AI systems for businesses through four solutions: Software Factory, Enterprise AI Agents, AI Security and AI SEO. We take on fixed-scope projects, or place engineers directly in your team.",
    why: "Why AISys exists",
    whyTitle: "AI is only worth something when it runs in real systems.",
    story: [
      <>
        Plenty of AI projects work fine on a laptop and stop there — never connected to the production line, the ERP or daily
        operations. AISys was set up to close that gap: we take on the model, the integration, the operations and the handover.
      </>,
      <>
        Building applied AI since {siteConfig.foundedYear}, starting with computer vision and AI agents, we organize our work around
        four areas that reinforce each other: <S>Software Factory</S> is the production core, <S>AI Agents</S> automate operations,{" "}
        <S>AI Security</S> tests before launch, and <S>AI SEO</S> brings customers in. Five systems are running in production at
        clients every day.
      </>,
      <>
        The team is small on purpose. The person you talk to in the first meeting is the one who designs the architecture and writes
        the code — no sales layer in between, no promises an engineer hasn&apos;t signed off on.
      </>,
      <>
        AISys is a brand of <S>{siteConfig.legalName}</S>, a US company (Irvine, California). The engineering team is based in Hanoi,
        Vietnam, works in English and Vietnamese, and takes on projects in Vietnam, Europe and the United States.
      </>,
    ],
    principles: "How we work",
    principlesTitle: "What we don't compromise on",
    team: "Team",
    teamTitle: "The people you'll work with",
    teamSub: "No middlemen — you work directly with the people responsible for the engineering.",
    portrait: (name: string, role: string) => `Portrait of ${name}, ${role}`,
    saas: "Our SaaS product",
    toolgo: "Beyond client projects, AISys also builds and runs ToolGo.",
    services: "See how we work",
  },
  vi: {
    title: "Đội kỹ sư nhỏ, làm AI ứng dụng từ 2020",
    description:
      "AISys xây dựng, vận hành và bảo mật hệ sinh thái AI cho doanh nghiệp qua bốn giải pháp: Software Factory, Enterprise AI Agents, AI Security và AI SEO. Chúng tôi nhận dự án trọn gói, hoặc cử kỹ sư tham gia trực tiếp vào đội của bạn.",
    why: "Vì sao có AISys",
    whyTitle: "AI chỉ có giá trị khi chạy được trong hệ thống thật.",
    story: [
      <>
        Rất nhiều dự án AI chạy tốt trên laptop rồi dừng lại ở đó — không nối được vào dây chuyền, ERP hay quy trình hằng ngày.
        AISys được lập ra để lấp khoảng trống ấy: chúng tôi nhận cả phần mô hình, tích hợp, vận hành và bàn giao.
      </>,
      <>
        Làm AI ứng dụng từ {siteConfig.foundedYear}, khởi đầu với thị giác máy tính và AI agent, chúng tôi tổ chức năng lực quanh bốn
        mảng bổ trợ cho nhau: <S>Software Factory</S> là lõi sản xuất, <S>AI Agents</S> tự động hoá nghiệp vụ, <S>AI Security</S>{" "}
        kiểm định trước khi ra thực tế, và <S>AI SEO</S> mang khách hàng tới. Hiện có 5 hệ thống đang chạy production hằng ngày ở
        khách hàng.
      </>,
      <>
        Đội ngũ nhỏ có chủ đích. Người bạn trao đổi trong buổi đầu tiên cũng là người thiết kế kiến trúc và viết code — không có lớp
        sales ở giữa, không có lời hứa mà kỹ sư không ký tên.
      </>,
      <>
        AISys là thương hiệu của <S>{siteConfig.legalName}</S>, công ty Mỹ (Irvine, California). Đội kỹ sư làm việc tại Hà Nội, trao đổi
        bằng tiếng Việt và tiếng Anh, nhận dự án ở Việt Nam, châu Âu và Mỹ.
      </>,
    ],
    principles: "Nguyên tắc làm việc",
    principlesTitle: "Những điều chúng tôi không thỏa hiệp",
    team: "Đội ngũ",
    teamTitle: "Những người bạn làm việc cùng",
    teamSub: "Không qua trung gian — bạn làm việc trực tiếp với người chịu trách nhiệm kỹ thuật.",
    portrait: (name: string, role: string) => `Ảnh chân dung ${name}, ${role}`,
    saas: "Sản phẩm SaaS của chúng tôi",
    toolgo: "Ngoài dự án, AISys còn phát triển và vận hành ToolGo.",
    services: "Xem dịch vụ",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: { absolute: pageMeta.about.title[lang] }, description: pageMeta.about.description[lang], alternates: alternatesFor(lang, routes.about) };
}

export default async function AboutPage() {
  const lang = await getLang();
  const t = T[lang];
  const { principles, stats, team } = getCompany(lang);
  return (
    <PageShell eyebrow={`About Us · Est. ${siteConfig.foundedYear}`} title={t.title} description={t.description} crumbs={[{ name: crumbNames.about[lang], path: routes.about }]}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": team.map((m) => personJsonLd(lang, m)) }),
        }}
      />
      {/* Stats */}
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06} className="bg-surface p-6">
            <p className="text-4xl font-semibold tracking-heading text-fg">{s.value}</p>
            <p className="mt-2 text-sm font-medium text-fg">{s.label}</p>
            <p className="mt-1 text-sm leading-relaxed text-subtle">{s.note}</p>
          </Reveal>
        ))}
      </div>

      {/* Story */}
      <section className="mt-28 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-soft">{t.why}</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-heading text-fg sm:text-4xl">
            {t.whyTitle}
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="space-y-5 text-base leading-relaxed text-muted">
          {t.story.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </Reveal>
      </section>


      {/* Principles */}
      <section className="mt-28">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-soft">{t.principles}</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-heading text-fg sm:text-4xl">{t.principlesTitle}</h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.06} className="flex">
              <SpotlightCard className="w-full p-6">
                <span className="relative flex size-9 items-center justify-center rounded-lg border border-line bg-ink/[0.03] text-accent-soft">
                  <p.icon className="size-4" />
                </span>
                <h3 className="relative mt-4 font-medium text-fg">{p.title}</h3>
                <p className="relative mt-1.5 text-sm leading-relaxed text-muted">{p.description}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="mt-28">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-soft">{t.team}</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-heading text-fg sm:text-4xl">{t.teamTitle}</h2>
            <p className="mt-3 text-base text-muted">{t.teamSub}</p>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08} className="flex">
              {/* id khớp @id của Person schema để link "Bởi …" ở bài blog nhảy tới đúng thẻ */}
              <SpotlightCard id={personId(m.name).split("#")[1]} className="flex w-full scroll-mt-24 flex-col p-6">
                <div className="relative flex items-center gap-4">
                  {teamPhotos[m.name] ? (
                    <Image
                      src={teamPhotos[m.name]}
                      alt={t.portrait(m.name, m.role)}
                      width={128}
                      height={128}
                      className="size-16 shrink-0 rounded-full border border-line object-cover"
                    />
                  ) : (
                    <span className="flex size-16 shrink-0 items-center justify-center rounded-full border border-line bg-surface-2 text-sm font-semibold tracking-wide text-fg">
                      {m.initials}
                    </span>
                  )}
                  <div>
                    <h3 className="font-medium text-fg">{m.name}</h3>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent-soft">{m.role}</p>
                  </div>
                </div>
                <p className="relative mt-5 text-sm leading-relaxed text-muted">{m.bio}</p>
                {teamProfiles[m.name]?.map((url) => (
                  <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="relative mt-4 inline-flex items-center gap-1 self-start text-sm text-fg underline-offset-4 hover:underline"
                  >
                    {url.includes("linkedin.com") ? "LinkedIn" : new URL(url).hostname}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                ))}
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Ecosystem */}
      <Reveal className="mt-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">{t.saas}</p>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <Image
                src={toolgoLockup.src}
                alt="ToolGo"
                width={toolgoLockup.width}
                height={toolgoLockup.height}
                className="h-10 w-auto rounded-lg border border-line"
              />
              <p className="text-lg font-medium text-fg">{t.toolgo}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={siteConfig.saasUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
              toolgo.app <ArrowUpRight className="size-4" />
            </a>
            <Link href={localizePath(lang, routes.services)} className={cn(buttonStyles.primary, "group")}>
              {t.services} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </Reveal>
    </PageShell>
  );
}
