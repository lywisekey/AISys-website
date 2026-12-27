"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useHref, useLang } from "@/components/I18nProvider";
import { buttonStyles } from "@/components/ui/styles";
import { CONSENT_EVENT, CONSENT_KEY, needsConsent } from "@/lib/analytics";
import { routes } from "@/lib/site";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const T = {
  en: {
    text: "We'd like to use Google Analytics to understand which pages are useful. It stays off unless you allow it.",
    more: "Privacy policy",
    accept: "Allow",
    decline: "Decline",
  },
  vi: {
    text: "Chúng tôi muốn dùng Google Analytics để biết trang nào hữu ích. Công cụ này chỉ bật khi bạn cho phép.",
    more: "Chính sách bảo mật",
    accept: "Cho phép",
    decline: "Từ chối",
  },
};

function read(): string | null {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return "unavailable";
  }
}

/** Banner xin phép analytics, tự hiện chỉ với khách ở VN và EU/EEA/UK/CH. Mở lại được qua CONSENT_EVENT (link "Cookie" ở footer). */
export function CookieConsent() {
  const lang = useLang();
  const href = useHref();
  const t = T[lang];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Hiện sau một nhịp để không chen vào lúc trang đang vẽ lần đầu.
    const timer = window.setTimeout(() => {
      if (read() === null && needsConsent()) setOpen(true);
    }, 800);
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_EVENT, reopen);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(CONSENT_EVENT, reopen);
    };
  }, []);

  const choose = (granted: boolean) => {
    const prev = read();
    try {
      localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied");
    } catch {}
    window.gtag?.("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
    // Lượt xem trang hiện tại đã gửi lúc chưa được phép (GA không tính), nên gửi lại một lần để trang này được đếm.
    if (granted && prev !== "granted" && needsConsent()) window.gtag?.("event", "page_view");
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label={lang === "vi" ? "Đồng ý cookie" : "Cookie consent"}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed inset-x-4 bottom-4 z-50 rounded-xl border border-line bg-surface p-4 shadow-[0_8px_30px_rgba(0,0,0,0.25)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:max-w-sm"
        >
          <p className="text-sm leading-relaxed text-muted">
            {t.text}{" "}
            <Link href={href(routes.privacy)} className="text-fg underline underline-offset-4">
              {t.more}
            </Link>
          </p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => choose(true)} className={cn(buttonStyles.primary, "h-9 flex-1")}>
              {t.accept}
            </button>
            <button type="button" onClick={() => choose(false)} className={cn(buttonStyles.secondary, "h-9 flex-1")}>
              {t.decline}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
