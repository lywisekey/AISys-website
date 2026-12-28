"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useHref, useLang } from "@/components/I18nProvider";
import { CONSENT_EVENT, CONSENT_KEY, needsConsent } from "@/lib/analytics";
import { routes } from "@/lib/site";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    aisysLoadGA?: () => boolean;
  }
}

const T = {
  en: {
    text: "We'd like to use Google Analytics to understand which pages are useful. It stays off unless you allow it.",
    short: "Allow Google Analytics? It stays off unless you do.",
    more: "Privacy policy",
    accept: "Allow",
    decline: "Decline",
  },
  vi: {
    text: "Chúng tôi muốn dùng Google Analytics để biết trang nào hữu ích. Công cụ này chỉ bật khi bạn cho phép.",
    short: "Cho phép Google Analytics? Chỉ bật khi bạn đồng ý.",
    more: "Chính sách bảo mật",
    accept: "Cho phép",
    decline: "Từ chối",
  },
};

// Hai nút cùng cỡ, cùng độ nổi (Allow/Decline ngang nhau); không ghép với buttonStyles vì cn() không gộp class trùng (h-10 vs h-9).
const btn =
  "inline-flex h-8 items-center justify-center whitespace-nowrap rounded-lg px-3 text-xs font-medium transition-all active:scale-[0.98] sm:h-9 sm:flex-1 sm:text-sm";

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
    if (granted) {
      // Lần đầu tải gtag.js: lệnh config đang chờ trong dataLayer sẽ tự gửi page_view của trang này.
      const fresh = window.aisysLoadGA?.();
      // gtag.js đã chạy từ trước (đổi ý từ "Từ chối" sang "Cho phép") thì gửi lại page_view để trang này được đếm.
      if (!fresh && prev !== "granted" && needsConsent()) window.gtag?.("event", "page_view");
    }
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
          // Mobile: một dải thấp, nằm phía trên nút chat (nút chat 60px ở góc phải-dưới); từ sm: thẻ ở góc TRÁI để không đè nút chat.
          className="fixed inset-x-2 bottom-[92px] z-50 flex items-center gap-3 rounded-xl border border-line bg-surface px-3 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.25)] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:block sm:max-w-sm sm:p-4"
        >
          <p className="min-w-0 flex-1 text-xs leading-snug text-muted sm:text-sm sm:leading-relaxed">
            <span className="sm:hidden">{t.short}</span>
            <span className="hidden sm:inline">{t.text}</span>{" "}
            <Link href={href(routes.privacy)} className="text-fg underline underline-offset-4">
              {t.more}
            </Link>
          </p>
          <div className="flex shrink-0 gap-2 sm:mt-3">
            <button type="button" onClick={() => choose(true)} className={cn(btn, "bg-fg text-bg hover:bg-fg/90")}>
              {t.accept}
            </button>
            <button type="button" onClick={() => choose(false)} className={cn(btn, "border border-line bg-ink/[0.03] text-fg hover:border-line-strong hover:bg-ink/[0.06]")}>
              {t.decline}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
