"use client";

import { motion } from "framer-motion";
import { Compass, Factory, Rocket, ShieldCheck, type LucideIcon } from "lucide-react";
import { useLang } from "@/components/I18nProvider";
import { Container, Reveal, SectionHeading } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

type Step = {
  no: string;
  title: string;
  description: string;
  output: string;
  icon: LucideIcon;
  core?: boolean;
};

type StepCopy = Pick<Step, "title" | "description" | "output">;

const BASE: Omit<Step, keyof StepCopy>[] = [
  { no: "01", icon: Compass },
  { no: "02", icon: Factory, core: true },
  { no: "03", icon: ShieldCheck },
  { no: "04", icon: Rocket },
];

const T = {
  en: {
    title: "A 4-step delivery process",
    description:
      "Software Factory is the production core: every solution is built, tested and handed over on the same standardized line.",
    steps: [
      {
        title: "Discovery & advice",
        description: "Assess your current systems, data and processes; pin down AI use cases with clear ROI and the target architecture.",
        output: "Architecture & roadmap report",
      },
      {
        title: "Build in the Software Factory",
        description: "Standardized spec → AI-assisted coding → automated testing → CI/CD. Working software delivered every 2-week sprint.",
        output: "Consistent, tested code",
      },
      {
        title: "Security testing (AI Security)",
        description: "Red-teaming, prompt-injection testing, data-leak review and compliance checks before go-live.",
        output: "Test report & remediation",
      },
      {
        title: "Operate & grow (Agents / SEO)",
        description: "Put AI agents into daily operations, monitor performance and grow organic channels with AI SEO.",
        output: "Operations SLA & KPI dashboard",
      },
    ] as StepCopy[],
  },
  vi: {
    title: "Quy trình triển khai 4 bước",
    description:
      "Software Factory là lõi sản xuất xuyên suốt: mọi giải pháp đều được xây dựng, kiểm thử và bàn giao trên cùng một dây chuyền chuẩn hóa.",
    steps: [
      {
        title: "Khảo sát & Tư vấn",
        description: "Đánh giá hiện trạng hệ thống, dữ liệu và quy trình; xác định use-case AI có ROI rõ ràng và kiến trúc mục tiêu.",
        output: "Báo cáo kiến trúc & lộ trình",
      },
      {
        title: "Xây dựng qua Software Factory",
        description: "Spec chuẩn hóa → AI hỗ trợ lập trình → kiểm thử tự động → CI/CD. Bàn giao sản phẩm chạy được sau mỗi sprint 2 tuần.",
        output: "Mã nguồn đồng nhất, có test",
      },
      {
        title: "Kiểm định bảo mật (AI Security)",
        description: "Red-teaming, kiểm thử Prompt Injection, rà soát rò rỉ dữ liệu và tiêu chuẩn tuân thủ trước khi go-live.",
        output: "Báo cáo kiểm định & khắc phục",
      },
      {
        title: "Vận hành & Tăng trưởng (Agents / SEO)",
        description: "Đưa AI Agents vào nghiệp vụ hằng ngày, giám sát hiệu năng và mở rộng kênh tăng trưởng tự nhiên qua AI SEO.",
        output: "SLA vận hành & dashboard KPI",
      },
    ] as StepCopy[],
  },
};

export function HowItWorks() {
  const t = T[useLang()];
  const STEPS: Step[] = BASE.map((b, i) => ({ ...b, ...t.steps[i] }) as Step);
  return (
    <section id="process" className="relative border-y border-line bg-ink/[0.015] py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title={t.title}
          description={t.description}
        />

        <div className="relative mt-16">
          {/* horizontal rail (desktop) */}
          <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-ink/10 lg:block">
            <motion.div
              className="h-full origin-left bg-accent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
            />
          </div>
          {/* vertical rail (mobile / tablet) */}
          <div aria-hidden className="absolute bottom-6 left-6 top-6 w-px bg-ink/10 lg:hidden">
            <motion.div
              className="w-full origin-top bg-accent"
              style={{ height: "100%" }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
            />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((s, i) => (
              <li key={s.no}>
                <Reveal delay={i * 0.12} className="flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                  <div className="relative shrink-0">
                    {s.core && <span aria-hidden className="ring-pulse absolute inset-0 rounded-xl border border-violet/50" />}
                    <span
                      className={cn(
                        "relative flex size-12 items-center justify-center rounded-xl border bg-surface",
                        s.core ? "border-violet bg-violet text-white" : "border-line text-muted",
                      )}
                    >
                      <s.icon className="size-5" />
                    </span>
                  </div>

                  <div
                    className={cn(
                      "flex-1 rounded-2xl border p-5 transition-colors lg:mt-6 lg:w-full",
                      s.core
                        ? "border-violet/40 bg-violet/[0.06]"
                        : "border-line bg-surface hover:border-ink/[0.14]",
                    )}
                  >
                    <div className="flex items-center gap-2 lg:justify-center">
                      <span className="font-mono text-xs text-accent-soft">{s.no}.</span>
                      {s.core && (
                        <span className="rounded-full border border-violet/30 bg-violet/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-violet">
                          Core
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-base font-semibold tracking-[-0.01em] text-fg">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
                    <p className="mt-4 border-t border-line pt-3 font-mono text-[11px] text-subtle">
                      <span className="text-ink/30">output →</span> {s.output}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
