"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CircleCheck, LoaderCircle } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { useHref, useLang } from "@/components/I18nProvider";
import { buttonStyles } from "@/components/ui/styles";
import { routes, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";
type Fields = { name: string; company: string; email: string; line: string; website: string };

const EMPTY: Fields = { name: "", company: "", email: "", line: "", website: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const T = {
  en: {
    errors: {
      invalid_input: "Please fill in your name, company, email and what you need.",
      rate_limited: "That was a little fast. Please try again in a minute.",
    } as Record<string, string>,
    failed: (email: string) => `We couldn't send your request. Please try again, or email us directly at ${email}.`,
    topic: "Interested in",
    doneTitle: "We've got your request!",
    doneA: "We'll reply to",
    doneB: "within 24 business hours.",
    another: "Send another request",
    name: "Full name",
    namePh: "Jane Doe",
    company: "Company",
    companyPh: "Company name",
    email: "Work email",
    need: "What do you need help with?",
    needPh: "A workflow that eats up hours, a system to build, a website to test…",
    privacyNote: "We only use this to reply to you.",
    privacy: "Privacy policy",
    sending: "Sending…",
    send: "Send request",
  },
  vi: {
    errors: {
      invalid_input: "Vui lòng điền đủ họ tên, công ty, email và nhu cầu.",
      rate_limited: "Bạn gửi hơi nhanh. Vui lòng thử lại sau một phút.",
    } as Record<string, string>,
    failed: (email: string) => `Không gửi được yêu cầu. Vui lòng thử lại, hoặc email trực tiếp tới ${email}.`,
    topic: "Quan tâm",
    doneTitle: "Đã nhận yêu cầu của bạn!",
    doneA: "Chúng tôi sẽ trả lời qua",
    doneB: "trong vòng 24 giờ làm việc.",
    another: "Gửi yêu cầu khác",
    name: "Họ và tên",
    namePh: "Nguyễn Văn A",
    company: "Công ty",
    companyPh: "Tên công ty",
    email: "Email công việc",
    need: "Bạn đang cần giải quyết việc gì?",
    needPh: "Quy trình đang tốn nhiều công, hệ thống cần xây, website cần kiểm thử…",
    privacyNote: "Thông tin chỉ dùng để trả lời bạn.",
    privacy: "Chính sách bảo mật",
    sending: "Đang gửi…",
    send: "Gửi yêu cầu",
  },
};

const inputCls =
  "w-full rounded-lg border border-line bg-bg/60 px-3.5 py-3 text-sm text-fg placeholder:text-subtle transition-colors focus:border-accent/60 focus:outline-none";

/** Gửi yêu cầu tới /api/contact (Resend → hộp thư AISys). */
async function submitContact(fields: Fields) {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
  });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) throw new Error(data.error || "send_failed");
}

/** Form liên hệ. `?topic=...` trên URL được điền sẵn vào ô nhu cầu. */
export function ContactForm() {
  const lang = useLang();
  const t = T[lang];
  const href = useHref();
  const [f, setF] = useState<Fields>(EMPTY);
  // Đọc ?topic= sau khi mount (không dùng useSearchParams) để form được render sẵn trong HTML tĩnh, không phải chờ Suspense (audit F4).
  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get("topic")?.slice(0, 120);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- chỉ chạy một lần khi mount, điền sẵn từ URL
    if (topic) setF((prev) => (prev.line ? prev : { ...prev, line: `${t.topic}: ${topic}\n` }));
  }, [t.topic]);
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
      setError(t.errors.invalid_input);
      return;
    }
    setStatus("loading");
    setError("");
    try {
      await submitContact(f);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      const code = err instanceof Error ? err.message : "";
      setError(t.errors[code] ?? t.failed(siteConfig.contactEmail));
    }
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "success" ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="status"
          className="rounded-xl border border-success/30 bg-success/[0.07] p-6"
        >
          <div className="flex items-start gap-3">
            <CircleCheck className="mt-0.5 size-5 shrink-0 text-success" />
            <div>
              <p className="font-medium text-fg">{t.doneTitle}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {t.doneA} <span className="text-fg">{f.email.trim()}</span> {t.doneB}
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setF(EMPTY);
                }}
                className="mt-3 text-xs text-subtle underline-offset-4 hover:text-fg hover:underline"
              >
                {t.another}
              </button>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -6 }} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs text-muted">{t.name}</span>
              <input autoComplete="name" placeholder={t.namePh} value={f.name} onChange={set("name")} maxLength={120} className={inputCls} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs text-muted">{t.company}</span>
              <input autoComplete="organization" placeholder={t.companyPh} value={f.company} onChange={set("company")} maxLength={160} className={inputCls} />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-xs text-muted">{t.email}</span>
            <input type="email" inputMode="email" autoComplete="email" placeholder="ten@congty.com" value={f.email} onChange={set("email")} maxLength={200} className={inputCls} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs text-muted">{t.need}</span>
            <textarea
              rows={6}
              placeholder={t.needPh}
              value={f.line}
              onChange={set("line")}
              maxLength={5000}
              className={cn(inputCls, "resize-y")}
            />
          </label>
          {/* honeypot: ẩn với người dùng, bot thường điền */}
          <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Website
              <input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} />
            </label>
          </div>
          <div className="flex flex-col-reverse items-start gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-subtle">
              {t.privacyNote}{" "}
              <Link href={href(routes.privacy)} className="underline underline-offset-4 hover:text-fg">
                {t.privacy}
              </Link>
            </p>
            <button type="submit" disabled={status === "loading"} className={cn(buttonStyles.primary, "group h-11 shrink-0 px-5")}>
              {status === "loading" ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" /> {t.sending}
                </>
              ) : (
                <>
                  {t.send} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </div>
          <p className="min-h-5 text-sm text-red-500" aria-live="polite">
            {status === "error" ? error : ""}
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
