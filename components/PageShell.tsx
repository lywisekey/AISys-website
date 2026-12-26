import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { BookingCTA, SiteFooter } from "@/components/FooterCTA";
import { Container } from "@/components/ui/primitives";
import { routes } from "@/lib/site";

/**
 * Khung dùng chung cho các trang con (/solutions, /services, /blog, /about).
 * Thay `children` bằng nội dung thật khi phát triển từng trang.
 */
export function PageShell({
  eyebrow,
  title,
  description,
  children,
  withCta = false,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  /** Hiển thị form đặt lịch tư vấn cuối trang */
  withCta?: boolean;
  /** "center": hero căn giữa kiểu trang sản phẩm, câu đầu của mô tả được nhấn mạnh */
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <>
      <main className="relative overflow-hidden">
        <Container className="relative py-24 sm:py-32">
          <Link href={routes.home} className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
            <ArrowLeft className="size-4" /> Trang chủ
          </Link>
          <div className={centered ? "mx-auto max-w-4xl text-center" : undefined}>
            <p className={centered ? "mt-12 text-sm text-muted" : "mt-10 font-mono text-xs uppercase tracking-[0.18em] text-accent-soft"}>
              {eyebrow}
            </p>
            <h1
              className={
                centered
                  ? "mt-4 text-balance text-4xl font-semibold tracking-[-0.025em] text-fg sm:text-6xl sm:leading-[1.06]"
                  : "mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-heading text-fg sm:text-5xl"
              }
            >
              {title}
            </h1>
            {description &&
              (centered ? (
                <Lead text={description} className="mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg" />
              ) : (
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>
              ))}
          </div>
          <div className={centered ? "mt-10" : "mt-14"}>
            {children ?? (
              <div className="rounded-2xl border border-dashed border-line bg-surface/50 p-10 text-center text-sm text-subtle">
                Nội dung trang đang được hoàn thiện.
              </div>
            )}
          </div>
        </Container>
        {withCta && <BookingCTA />}
      </main>
      <SiteFooter />
    </>
  );
}

/** Đoạn dẫn: câu đầu chữ đậm màu chính, phần còn lại màu phụ. */
export function Lead({ text, className }: { text: string; className?: string }) {
  const i = text.search(/[.:]\s/);
  const head = i > 0 ? text.slice(0, i + 1) : text;
  const rest = i > 0 ? text.slice(i + 1) : "";
  return (
    <p className={className}>
      <span className="font-medium text-fg">{head}</span>
      <span className="text-muted">{rest}</span>
    </p>
  );
}
