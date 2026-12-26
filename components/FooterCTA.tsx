"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, CircleCheck, Clock, LoaderCircle, Lock, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Logo } from "@/components/Logo";
import { Container, Reveal, buttonStyles } from "@/components/ui/primitives";
import { products, routes, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Fields = { name: string; company: string; email: string; line: string; website: string };
const EMPTY: Fields = { name: "", company: "", email: "", line: "", website: "" };

const ERRORS: Record<string, string> = {
  invalid_input: "Vui lòng điền đủ họ tên, công ty, email và nhu cầu.",
  rate_limited: "Bạn gửi hơi nhanh. Vui lòng thử lại sau một phút.",
};

/** Gửi yêu cầu tư vấn tới /api/contact (Resend → hộp thư AISys). */
async function submitBooking(fields: Fields) {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
  });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) throw new Error(data.error || "send_failed");
}

export function FooterCTA() {
  return (
    <>
      <BookingCTA />
      <SiteFooter />
    </>
  );
}

const inputCls =
  "w-full rounded-lg border border-line bg-bg/60 px-3 py-2.5 text-sm text-fg placeholder:text-subtle transition-colors focus:border-accent/60 focus:outline-none";

export function BookingCTA() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (status === "error") setStatus("idle");
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!f.name.trim() || !f.company.trim() || !f.line.trim() || !EMAIL_RE.test(f.email.trim())) {
      setStatus("error");
      setError(ERRORS.invalid_input);
      return;
    }
    setStatus("loading");
    setError("");
    try {
      await submitBooking(f);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      const code = err instanceof Error ? err.message : "";
      setError(ERRORS[code] ?? `Không gửi được yêu cầu. Vui lòng thử lại, hoặc email trực tiếp tới ${siteConfig.contactEmail}.`);
    }
  };

  return (
    <section id={siteConfig.contactAnchor} className="relative py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-16 sm:px-12 sm:py-20">
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-accent" />

            <div className="relative mx-auto max-w-2xl text-center">
              <h2 className="text-balance text-3xl font-semibold tracking-heading text-fg sm:text-5xl sm:leading-[1.08]">
                Kể cho chúng tôi nghe bài toán của bạn
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-balance text-base leading-relaxed text-muted">
                Kỹ sư AISys đọc trực tiếp và trả lời trong 24 giờ làm việc, kèm đề xuất buổi trao đổi 60 phút.
              </p>

              <div className="mx-auto mt-10 max-w-lg text-left">
                <AnimatePresence mode="wait" initial={false}>
                  {status === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      role="status"
                      className="rounded-xl border border-success/30 bg-success/[0.07] p-5"
                    >
                      <div className="flex items-start gap-3">
                        <CircleCheck className="mt-0.5 size-5 shrink-0 text-success" />
                        <div>
                          <p className="text-sm font-medium text-fg">Đã nhận yêu cầu của bạn!</p>
                          <p className="mt-1 text-sm leading-relaxed text-muted">
                            Chúng tôi sẽ trả lời qua <span className="text-fg">{f.email.trim()}</span> trong vòng 24 giờ làm việc.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setStatus("idle");
                              setF(EMPTY);
                            }}
                            className="mt-3 text-xs text-subtle underline-offset-4 hover:text-fg hover:underline"
                          >
                            Gửi yêu cầu khác
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={onSubmit}
                      noValidate
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="space-y-3"
                    >
                      <div className="grid gap-3 sm:grid-cols-2">
                        <label className="block">
                          <span className="sr-only">Họ và tên</span>
                          <input autoComplete="name" placeholder="Họ và tên" value={f.name} onChange={set("name")} maxLength={120} className={inputCls} />
                        </label>
                        <label className="block">
                          <span className="sr-only">Công ty</span>
                          <input autoComplete="organization" placeholder="Công ty" value={f.company} onChange={set("company")} maxLength={160} className={inputCls} />
                        </label>
                      </div>
                      <label className="block">
                        <span className="sr-only">Email công việc</span>
                        <input type="email" inputMode="email" autoComplete="email" placeholder="ten@congty.com" value={f.email} onChange={set("email")} maxLength={200} className={inputCls} />
                      </label>
                      <label className="block">
                        <span className="sr-only">Nhu cầu</span>
                        <textarea rows={4} placeholder="Bạn đang cần giải quyết việc gì?" value={f.line} onChange={set("line")} maxLength={5000} className={cn(inputCls, "resize-y")} />
                      </label>
                      {/* honeypot: ẩn với người dùng, bot thường điền */}
                      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                        <label>
                          Website
                          <input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} />
                        </label>
                      </div>
                      <div className="flex flex-col-reverse items-start gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                        <p id="contact-error" className="min-h-5 text-xs text-red-500" aria-live="polite">
                          {status === "error" ? error : ""}
                        </p>
                        <button type="submit" disabled={status === "loading"} className={cn(buttonStyles.primary, "group h-10 shrink-0")}>
                          {status === "loading" ? (
                            <>
                              <LoaderCircle className="size-4 animate-spin" /> Đang gửi…
                            </>
                          ) : (
                            <>
                              Gửi yêu cầu <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-xs text-subtle">
                        Thông tin chỉ dùng để trả lời bạn. Xem{" "}
                        <Link href={routes.privacy} className="underline underline-offset-4 hover:text-fg">
                          chính sách bảo mật
                        </Link>
                        .
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-subtle">
                <li className="flex items-center gap-1.5">
                  <Clock className="size-3.5" /> Phản hồi trong 24 giờ
                </li>
                <li className="flex items-center gap-1.5">
                  <Lock className="size-3.5" /> Ký NDA trước khi trao đổi
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="size-3.5" /> Miễn phí buổi tư vấn đầu
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

const FOOTER_COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Giải pháp",
    links: [{ label: "Tổng quan giải pháp", href: routes.solutions }, ...products.map((p) => ({ label: p.name, href: p.href }))],
  },
  {
    title: "Công ty",
    links: [
      { label: "Cách hợp tác", href: routes.services },
      { label: "About Us", href: routes.about },
      { label: "Blog", href: routes.blog },
      { label: "Liên hệ", href: routes.contact },
    ],
  },
  {
    title: "Tài nguyên",
    links: [
      { label: "Case studies", href: routes.blog },
      { label: "Tài liệu kỹ thuật", href: routes.blog },
      { label: "Chính sách bảo mật", href: routes.privacy },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Logo variant="full" />
            <p className="mt-4 text-sm leading-relaxed text-muted">{siteConfig.description}</p>
            <a href={`mailto:${siteConfig.contactEmail}`} className="mt-4 inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
              <Mail className="size-4" /> {siteConfig.contactEmail}
            </a>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-medium text-fg">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-muted transition-colors hover:text-fg">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-subtle sm:flex-row sm:items-center">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
          <Link href={routes.privacy} className="hover:text-fg">
            Chính sách bảo mật
          </Link>
        </div>
      </Container>
    </footer>
  );
}
