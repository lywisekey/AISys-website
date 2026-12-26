import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { teamPhotos, toolgoLockup } from "@/lib/media";
import { Reveal, SpotlightCard } from "@/components/ui/primitives";
import { buttonStyles } from "@/components/ui/styles";
import { principles, stats, team } from "@/lib/company";
import { routes, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "AISys là công ty dịch vụ AI thành lập năm 2020, tập trung vào thị giác máy tính và AI agent. Đội kỹ sư in-house, trao đổi trực tiếp, không qua trung gian.",
};

export default function AboutPage() {
  return (
    <PageShell
      eyebrow={`About Us · Est. ${siteConfig.foundedYear}`}
      title="Đội kỹ sư nhỏ, làm AI ứng dụng từ 2020"
      description="AISys xây dựng, vận hành và bảo mật hệ sinh thái AI cho doanh nghiệp qua bốn giải pháp: Software Factory, Enterprise AI Agents, AI Security và AI SEO. Chúng tôi nhận dự án trọn gói, hoặc cử kỹ sư tham gia trực tiếp vào đội của bạn."
      withCta
    >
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
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-soft">Vì sao có AISys</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-heading text-fg sm:text-4xl">
            AI chỉ có giá trị khi chạy được trong hệ thống thật.
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="space-y-5 text-base leading-relaxed text-muted">
          <p>
            Rất nhiều dự án AI chạy tốt trên laptop rồi dừng lại ở đó — không nối được vào dây chuyền, ERP hay quy trình hằng
            ngày. AISys được lập ra để lấp khoảng trống ấy: chúng tôi nhận cả phần mô hình, tích hợp, vận hành và bàn giao.
          </p>
          <p>
            Làm AI ứng dụng từ {siteConfig.foundedYear}, khởi đầu với thị giác máy tính và AI agent, chúng tôi tổ chức năng lực
            quanh bốn mảng bổ trợ cho nhau: <span className="text-fg">Software Factory</span> là lõi sản xuất,{" "}
            <span className="text-fg">AI Agents</span> tự động hoá nghiệp vụ, <span className="text-fg">AI Security</span> kiểm
            định trước khi ra thực tế, và <span className="text-fg">AI SEO</span> mang khách hàng tới. Hiện có 5 hệ thống đang
            chạy production hằng ngày ở khách hàng.
          </p>
          <p>
            Đội ngũ nhỏ có chủ đích. Người bạn trao đổi trong buổi đầu tiên cũng là người thiết kế kiến trúc và viết code —
            không có lớp sales ở giữa, không có lời hứa mà kỹ sư không ký tên.
          </p>
        </Reveal>
      </section>


      {/* Principles */}
      <section className="mt-28">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-soft">Nguyên tắc làm việc</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-heading text-fg sm:text-4xl">Những điều chúng tôi không thỏa hiệp</h2>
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
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-soft">Đội ngũ</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-heading text-fg sm:text-4xl">Những người bạn làm việc cùng</h2>
            <p className="mt-3 text-base text-muted">Không qua trung gian — bạn làm việc trực tiếp với người chịu trách nhiệm kỹ thuật.</p>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08} className="flex">
              <SpotlightCard className="flex w-full flex-col p-6">
                <div className="relative flex items-center gap-4">
                  {teamPhotos[m.name] ? (
                    <Image
                      src={teamPhotos[m.name]}
                      alt={`Ảnh chân dung ${m.name}, ${m.role}`}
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
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Ecosystem */}
      <Reveal className="mt-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">Sản phẩm SaaS của chúng tôi</p>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <Image
                src={toolgoLockup.src}
                alt="ToolGo"
                width={toolgoLockup.width}
                height={toolgoLockup.height}
                className="h-10 w-auto rounded-lg border border-line"
              />
              <p className="text-lg font-medium text-fg">Ngoài dự án, AISys còn phát triển và vận hành ToolGo.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={siteConfig.saasUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
              toolgo.app <ArrowUpRight className="size-4" />
            </a>
            <Link href={routes.services} className={cn(buttonStyles.primary, "group")}>
              Xem dịch vụ <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </Reveal>
    </PageShell>
  );
}
