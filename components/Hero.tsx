"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageSquare } from "lucide-react";
import { useLang } from "@/components/I18nProvider";
import { ArchitectureDiagram } from "@/components/visuals/ArchitectureDiagram";
import { HeroStage } from "@/components/visuals/HeroStage";
import { BookingLink, Container } from "@/components/ui/primitives";
import { buttonBase, buttonTone } from "@/components/ui/styles";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

// Không ẩn (opacity 0) nội dung trên màn hình đầu: HTML SSR hiển thị ngay tiêu đề H1 (LCP), chỉ trượt nhẹ khi hydrate.
const fadeUp = (delay: number) => ({
  initial: { y: 16 },
  animate: { y: 0 },
  transition: { duration: 0.7, ease: EASE, delay },
});

const T = {
  en: {
    h1a: "Build, run and secure",
    h1b: "AI systems for your business.",
    sub: "From a high-speed Software Factory and AI agents that automate your workflows to security testing and lasting SEO growth.",
    explore: "Explore solutions",
    contact: "Contact",
  },
  vi: {
    h1a: "Xây dựng, vận hành và bảo mật",
    h1b: "hệ sinh thái AI cho doanh nghiệp.",
    sub: "Từ nền tảng sản xuất phần mềm tốc độ cao (Software Factory), triển khai AI Agent tự động hóa quy trình, đến kiểm định bảo mật và tăng trưởng SEO bền vững.",
    explore: "Khám phá giải pháp",
    contact: "Liên hệ",
  },
};

export function Hero() {
  const t = T[useLang()];
  return (
    <section className="relative -mt-16 overflow-hidden pb-20 sm:pb-28">
      {/* sân khấu 3D các giải pháp (trang trí), chữ nằm ở phần dưới, đè lên chỗ sân khấu tan vào nền */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: EASE }}
        className="absolute inset-x-0 top-0 h-[360px] sm:h-[480px]"
      >
        <HeroStage className="absolute inset-0" />
      </motion.div>

      <Container className="relative pt-[260px] sm:pt-[340px]">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div {...fadeUp(0)} className="flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink/[0.03] py-1 pl-2.5 pr-3 text-xs text-muted backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {siteConfig.tagline}
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-7 text-balance text-[40px] font-semibold leading-[1.05] tracking-heading text-fg sm:text-6xl lg:text-[76px]"
          >
            {t.h1a} <span className="text-muted">{t.h1b}</span>
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="mx-auto mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted sm:text-lg">
            {t.sub}
          </motion.p>

          {/* hai nút luôn nằm cạnh nhau, vừa với chữ (mobile không giãn hết bề ngang) */}
          <motion.div {...fadeUp(0.24)} className="mt-9 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <a href="#solutions" className={cn(buttonBase, buttonTone.primary, "group h-11 rounded-lg px-5 text-sm")}>
              {t.explore}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <BookingLink className={cn(buttonBase, buttonTone.secondary, "h-11 rounded-lg px-4 text-sm sm:px-5")}>
              <MessageSquare className="size-4 text-muted" />
              {t.contact}
            </BookingLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.35 }}
          className="relative mt-16 sm:mt-20"
        >
          <ArchitectureDiagram />
        </motion.div>
      </Container>
    </section>
  );
}
