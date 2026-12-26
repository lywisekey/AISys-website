"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { AgentConsole } from "@/components/mockups/AgentConsole";
import { PipelineFlow } from "@/components/mockups/PipelineFlow";
import { SecurityStatus } from "@/components/mockups/SecurityStatus";
import { SeoChart } from "@/components/mockups/SeoChart";
import { Container, Reveal, SectionHeading, SpotlightCard } from "@/components/ui/primitives";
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

const ITEMS: BentoItem[] = [
  {
    slug: "ai-agents",
    title: "AI Agents thiết kế riêng cho nghiệp vụ doanh nghiệp",
    description:
      "Tự động hóa các quy trình lặp đi lặp lại, kết nối trực tiếp với dữ liệu nội bộ (CRM, ERP, Docs) để tra cứu, lập báo cáo và xử lý tác vụ 24/7 với độ chính xác cao.",
    tags: ["Kết nối dữ liệu nội bộ", "Kiểm soát quyền truy cập", "Vận hành 24/7"],
    mockup: <AgentConsole />,
    className: "md:col-span-6 lg:col-span-7",
  },
  {
    slug: "software-factory",
    title: "Software Factory: Sản xuất phần mềm tốc độ & chuẩn mực",
    description:
      "Mô hình phát triển phần mềm thế hệ mới được vận hành nội bộ bởi chúng tôi — kết hợp quy trình chuẩn hóa với AI hỗ trợ lập trình, kiểm thử tự động (Automated Testing) và triển khai liên tục.",
    tags: ["Rút ngắn thời gian ra mắt", "Chất lượng mã nguồn đồng nhất", "Sẵn sàng mở rộng"],
    mockup: <PipelineFlow />,
    className: "md:col-span-6 lg:col-span-5",
  },
  {
    slug: "ai-security",
    title: "Bảo vệ hệ thống AI & dữ liệu cốt lõi",
    description:
      "Kiểm thử xâm nhập (Red-teaming), phòng chống tấn công Prompt Injection và kiểm soát rò rỉ dữ liệu nhạy cảm trước khi đưa ứng dụng AI vào vận hành thực tế.",
    mockup: <SecurityStatus />,
    className: "md:col-span-6 lg:col-span-5",
  },
  {
    slug: "ai-seo",
    title: "Tăng trưởng lưu lượng tìm kiếm tự nhiên với AI",
    description:
      "Hệ thống hóa nghiên cứu từ khóa, tối ưu cấu trúc nội dung chuẩn SEO kỹ thuật (Technical SEO) và mở rộng độ phủ trên cả Google lẫn các công cụ tìm kiếm AI (GEO/AEO).",
    mockup: <SeoChart />,
    className: "md:col-span-6 lg:col-span-7",
  },
];

export function BentoProducts() {
  return (
    <section id="solutions" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Solutions"
          title="Năng lực cốt lõi của chúng tôi"
          description="Làm phần mềm, tự động hoá nghiệp vụ, bảo mật và tăng trưởng: bốn giải pháp dùng chung một nền tảng, dùng riêng hay ghép lại đều được."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-12 sm:mt-16">
          {ITEMS.map((item, i) => (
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
          href={product.href}
          aria-label={`Tìm hiểu ${product.name}`}
          className="flex size-8 items-center justify-center rounded-full border border-line text-subtle transition-all duration-300 hover:border-ink/20 hover:text-fg group-hover/spot:text-fg"
        >
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/spot:-translate-y-px group-hover/spot:translate-x-px" />
        </Link>
      </div>

      <div className="relative mt-6">
        <p className="text-sm font-medium text-subtle">
          {product.name} <span className="text-ink/20">/</span> {product.nameVi}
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

      <div className="relative mt-8 flex-1 content-end">{item.mockup}</div>
    </SpotlightCard>
  );
}
