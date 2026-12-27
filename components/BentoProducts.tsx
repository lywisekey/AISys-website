"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { AgentConsole } from "@/components/mockups/AgentConsole";
import { PipelineFlow } from "@/components/mockups/PipelineFlow";
import { SecurityStatus } from "@/components/mockups/SecurityStatus";
import { SeoChart } from "@/components/mockups/SeoChart";
import { useHref, useLang } from "@/components/I18nProvider";
import { Container, Reveal, SectionHeading, SpotlightCard } from "@/components/ui/primitives";
import type { L10n } from "@/lib/i18n";
import { getProduct, type ProductSlug } from "@/lib/site";
import { cn } from "@/lib/utils";

type BentoItem = {
  slug: ProductSlug;
  title: string;
  description: string;
  tags?: string[];
  mockup: ReactNode;
  className: string;
};

type Copy = { title: string; description: string; tags?: string[] };

const COPY: L10n<Record<ProductSlug, Copy>> = {
  en: {
    "ai-agents": {
      title: "AI agents built for how your business actually works",
      description:
        "Automate repetitive workflows and connect straight to your internal data (CRM, ERP, docs) to look things up, build reports and handle tasks 24/7 with high accuracy.",
      tags: ["Connected to internal data", "Access control", "Runs 24/7"],
    },
    "software-factory": {
      title: "Software Factory: fast, consistent software delivery",
      description:
        "A new way of building software that we run in-house: standardized processes combined with AI-assisted coding, automated testing and continuous delivery.",
      tags: ["Shorter time to market", "Consistent code quality", "Ready to scale"],
    },
    "ai-security": {
      title: "Protect your AI systems and core data",
      description:
        "Red-teaming, defense against prompt injection and control of sensitive data leaks before your AI applications go into production.",
    },
    "ai-seo": {
      title: "Grow organic search traffic with AI",
      description:
        "Systematic keyword research, content structured to technical SEO standards, and wider reach across Google and AI search engines (GEO/AEO).",
    },
  },
  vi: {
    "ai-agents": {
      title: "AI Agents thiết kế riêng cho nghiệp vụ doanh nghiệp",
      description:
        "Tự động hóa các quy trình lặp đi lặp lại, kết nối trực tiếp với dữ liệu nội bộ (CRM, ERP, Docs) để tra cứu, lập báo cáo và xử lý tác vụ 24/7 với độ chính xác cao.",
      tags: ["Kết nối dữ liệu nội bộ", "Kiểm soát quyền truy cập", "Vận hành 24/7"],
    },
    "software-factory": {
      title: "Software Factory: Sản xuất phần mềm tốc độ & chuẩn mực",
      description:
        "Mô hình phát triển phần mềm thế hệ mới được vận hành nội bộ bởi chúng tôi — kết hợp quy trình chuẩn hóa với AI hỗ trợ lập trình, kiểm thử tự động (Automated Testing) và triển khai liên tục.",
      tags: ["Rút ngắn thời gian ra mắt", "Chất lượng mã nguồn đồng nhất", "Sẵn sàng mở rộng"],
    },
    "ai-security": {
      title: "Bảo vệ hệ thống AI & dữ liệu cốt lõi",
      description:
        "Kiểm thử xâm nhập (Red-teaming), phòng chống tấn công Prompt Injection và kiểm soát rò rỉ dữ liệu nhạy cảm trước khi đưa ứng dụng AI vào vận hành thực tế.",
    },
    "ai-seo": {
      title: "Tăng trưởng lưu lượng tìm kiếm tự nhiên với AI",
      description:
        "Hệ thống hóa nghiên cứu từ khóa, tối ưu cấu trúc nội dung chuẩn SEO kỹ thuật (Technical SEO) và mở rộng độ phủ trên cả Google lẫn các công cụ tìm kiếm AI (GEO/AEO).",
    },
  },
};

const LAYOUT: { slug: ProductSlug; mockup: ReactNode; className: string }[] = [
  { slug: "ai-agents", mockup: <AgentConsole />, className: "md:col-span-6 lg:col-span-7" },
  { slug: "software-factory", mockup: <PipelineFlow />, className: "md:col-span-6 lg:col-span-5" },
  { slug: "ai-security", mockup: <SecurityStatus />, className: "md:col-span-6 lg:col-span-5" },
  { slug: "ai-seo", mockup: <SeoChart />, className: "md:col-span-6 lg:col-span-7" },
];

const HEADING = {
  en: {
    title: "What we do best",
    description:
      "Building software, automating operations, security and growth: four solutions on one shared platform. Use one, or combine them.",
  },
  vi: {
    title: "Năng lực cốt lõi của chúng tôi",
    description:
      "Làm phần mềm, tự động hoá nghiệp vụ, bảo mật và tăng trưởng: bốn giải pháp dùng chung một nền tảng, dùng riêng hay ghép lại đều được.",
  },
};

export function BentoProducts() {
  const lang = useLang();
  const items: BentoItem[] = LAYOUT.map((l) => ({ ...l, ...COPY[lang][l.slug] }));
  return (
    <section id="solutions" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Solutions" title={HEADING[lang].title} description={HEADING[lang].description} />

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-12 sm:mt-16">
          {items.map((item, i) => (
            <Reveal key={item.slug} delay={(i % 2) * 0.08} className={cn("flex", item.className)}>
              <BentoCard item={item} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function BentoCard({ item }: { item: BentoItem }) {
  const lang = useLang();
  const href = useHref();
  const product = getProduct(item.slug);
  if (!product) return null;
  const Icon = product.icon;

  return (
    <SpotlightCard className="flex w-full flex-col p-6 sm:p-8">
      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink/[0.03] py-1 pl-1.5 pr-2.5">
          <span className="flex size-5 items-center justify-center rounded-full bg-ink/[0.06]" style={{ color: product.tint }}>
            <Icon className="size-3" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">{product.label}</span>
        </span>
        <Link
          href={href(product.href)}
          aria-label={`${lang === "vi" ? "Tìm hiểu" : "Learn about"} ${product.name}`}
          className="flex size-8 items-center justify-center rounded-full border border-line text-subtle transition-all duration-300 hover:border-ink/20 hover:text-fg group-hover/spot:text-fg"
        >
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/spot:-translate-y-px group-hover/spot:translate-x-px" />
        </Link>
      </div>

      <div className="relative mt-6">
        <p className="text-sm font-medium text-subtle">
          {product.name} <span className="text-ink/20">/</span> {product.subtitle[lang]}
        </p>
        <h3 className="mt-2 text-balance text-xl font-semibold leading-snug tracking-[-0.02em] text-fg sm:text-2xl">{item.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">{item.description}</p>

        {item.tags && (
          <ul className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-fg/80">
            {item.tags.map((t, i) => (
              <li key={t} className="flex items-center gap-2">
                {i > 0 && <span className="text-ink/20">•</span>}
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="relative mt-8 flex-1 content-end">
        {item.mockup}
        {/* Số trong mockup là ví dụ, không phải kết quả cam kết */}
        <p className="mt-2 text-right font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">
          {lang === "vi" ? "Giao diện minh hoạ, số liệu mẫu" : "Illustrative UI, sample data"}
        </p>
      </div>
    </SpotlightCard>
  );
}
