"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";
export { buttonStyles } from "@/components/ui/styles";
import { useHref } from "@/components/I18nProvider";
import { routes } from "@/lib/site";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

/* ───────────────────────── Reveal (fade-up on scroll) ───────────────────────── */
/**
 * Hiện dần khi cuộn tới. HTML render sẵn ở trạng thái HIỆN (không ghi opacity:0 vào HTML), để nội dung luôn thấy được
 * khi không có JavaScript, khi công cụ chụp toàn trang (không cuộn) hoặc trình tự động hoá đọc trang.
 * Chỉ ẩn rồi hiện dần với khối nằm dưới màn hình đầu tiên, trên trình duyệt thật, khi người dùng không tắt chuyển động.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || navigator.webdriver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top > window.innerHeight) setArmed(true);
  }, []);
  const hidden = armed && !inView;
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={hidden ? { opacity: 0, y } : { opacity: 1, y: 0 }}
      transition={hidden ? { duration: 0 } : { duration: 0.65, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ───────────────────────── Container ───────────────────────── */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-16", className)}>{children}</div>;
}

/* ───────────────────────── Section heading ───────────────────────── */
export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={cn("mx-auto max-w-2xl text-center", className)}>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-soft">{eyebrow}</p>
      <h2 className="mt-4 text-balance text-3xl font-semibold tracking-heading text-fg sm:text-4xl md:text-[44px] md:leading-[1.1]">
        {title}
      </h2>
      {description && <p className="mt-4 text-balance text-base leading-relaxed text-muted">{description}</p>}
    </Reveal>
  );
}

/* ───────────────────────── Card (flat) ───────────────────────── */
/** Card phẳng: viền 1px, hover đậm viền. (Giữ tên SpotlightCard để không phải đổi chỗ dùng.) */
export function SpotlightCard({
  children,
  className,
  ...rest
}: ComponentProps<"div"> & { children: ReactNode }) {
  return (
    <div
      className={cn(
        "group/spot relative overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-200 hover:border-line-strong",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

/* ───────────────────────── Buttons ───────────────────────── */
/** Link tới trang liên hệ. `topic` được điền sẵn vào ô nhu cầu của form. */
export function BookingLink({
  children,
  className,
  onNavigate,
  topic,
}: {
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
  topic?: string;
}) {
  const href = useHref();
  return (
    <Link
      href={href(topic ? `${routes.contact}?topic=${encodeURIComponent(topic)}` : routes.contact)}
      className={className}
      onClick={onNavigate}
      // Biến thể ?topic= chỉ để điền sẵn form; canonical của /contact đã gom về một URL,
      // nofollow giảm việc crawler đi theo từng biến thể (nhóm trùng title).
      rel={topic ? "nofollow" : undefined}
    >
      {children}
    </Link>
  );
}

/* ───────────────────────── Small pieces ───────────────────────── */
export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-line bg-ink/[0.03] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function WindowChrome({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <div className="flex items-center gap-3 border-b border-line px-3.5 py-2.5">
      <div className="flex gap-1.5" aria-hidden>
        <span className="size-2.5 rounded-full bg-ink/10" />
        <span className="size-2.5 rounded-full bg-ink/10" />
        <span className="size-2.5 rounded-full bg-ink/10" />
      </div>
      <span className="truncate font-mono text-[11px] text-subtle">{title}</span>
      <div className="ml-auto">{right}</div>
    </div>
  );
}
