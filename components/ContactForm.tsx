"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CircleCheck, LoaderCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { buttonStyles } from "@/components/ui/styles";
import { routes, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";
type Fields = { name: string; company: string; email: string; line: string; website: string };

const EMPTY: Fields = { name: "", company: "", email: "", line: "", website: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ERRORS: Record<string, string> = {
  invalid_input: "Vui lòng điền đủ họ tên, công ty, email và nhu cầu.",
  rate_limited: "Bạn gửi hơi nhanh. Vui lòng thử lại sau một phút.",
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
  const topic = useSearchParams().get("topic")?.slice(0, 120) ?? "";
  const [f, setF] = useState<Fields>(() => ({ ...EMPTY, line: topic ? `Quan tâm: ${topic}\n` : "" }));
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
      await submitContact(f);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      const code = err instanceof Error ? err.message : "";
      setError(ERRORS[code] ?? `Không gửi được yêu cầu. Vui lòng thử lại, hoặc email trực tiếp tới ${siteConfig.contactEmail}.`);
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
              <p className="font-medium text-fg">Đã nhận yêu cầu của bạn!</p>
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
        <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -6 }} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs text-muted">Họ và tên</span>
              <input autoComplete="name" placeholder="Nguyễn Văn A" value={f.name} onChange={set("name")} maxLength={120} className={inputCls} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs text-muted">Công ty</span>
              <input autoComplete="organization" placeholder="Tên công ty" value={f.company} onChange={set("company")} maxLength={160} className={inputCls} />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-xs text-muted">Email công việc</span>
            <input type="email" inputMode="email" autoComplete="email" placeholder="ten@congty.com" value={f.email} onChange={set("email")} maxLength={200} className={inputCls} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs text-muted">Bạn đang cần giải quyết việc gì?</span>
            <textarea
              rows={6}
              placeholder="Quy trình đang tốn nhiều công, hệ thống cần xây, website cần kiểm thử…"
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
              Thông tin chỉ dùng để trả lời bạn.{" "}
              <Link href={routes.privacy} className="underline underline-offset-4 hover:text-fg">
                Chính sách bảo mật
              </Link>
            </p>
            <button type="submit" disabled={status === "loading"} className={cn(buttonStyles.primary, "group h-11 shrink-0 px-5")}>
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
          <p className="min-h-5 text-sm text-red-500" aria-live="polite">
            {status === "error" ? error : ""}
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
