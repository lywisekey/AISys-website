"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { Check, ScanLine, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/components/I18nProvider";
import type { L10n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const T: L10n<{ run: string; scanning: string; rerun: string; clean: string; num: string }> = {
  en: {
    run: "Run red-team scan",
    scanning: "Trying 1,250 attack scenarios…",
    rerun: "Run again",
    clean: "0 critical vulnerabilities · Ready to go live",
    num: "en-US",
  },
  vi: {
    run: "Chạy red-team scan",
    scanning: "Đang thử 1.250 kịch bản tấn công…",
    rerun: "Chạy lại",
    clean: "0 lỗ hổng nghiêm trọng · Sẵn sàng go-live",
    num: "vi-VN",
  },
};

const INITIAL_BARS = [4, 6, 3, 8, 5, 9, 4, 7, 11, 6, 8, 5, 10, 7, 12, 9];

type ScanState = "idle" | "scanning" | "clean";

export function SecurityStatus() {
  const t = T[useLang()];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const [blocked, setBlocked] = useState(1284);
  const [bars, setBars] = useState(INITIAL_BARS);
  const [scan, setScan] = useState<ScanState>("idle");
  const [progress, setProgress] = useState(0);

  // live counter of blocked injection attempts
  useEffect(() => {
    if (!inView) return;
    const id = window.setInterval(() => {
      const n = 1 + Math.floor(Math.random() * 4);
      setBlocked((b) => b + n);
      setBars((prev) => [...prev.slice(1), 3 + Math.floor(Math.random() * 10)]);
    }, 2200);
    return () => window.clearInterval(id);
  }, [inView]);

  // red-team scan simulation
  useEffect(() => {
    if (scan !== "scanning") return;
    if (progress >= 100) {
      const done = window.setTimeout(() => setScan("clean"), 250);
      return () => window.clearTimeout(done);
    }
    const id = window.setTimeout(() => setProgress((p) => Math.min(100, p + 4 + Math.random() * 6)), 90);
    return () => window.clearTimeout(id);
  }, [scan, progress]);

  const startScan = () => {
    setProgress(0);
    setScan("scanning");
  };

  const max = Math.max(...bars);

  return (
    <div ref={ref} className="overflow-hidden rounded-xl border border-line bg-bg/70">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-4 text-emerald-400 light:text-emerald-600" />
          <span className="text-[13px] font-medium text-fg">Security Posture</span>
        </div>
        <span className="font-mono text-[11px] text-subtle">
          score <span className="text-emerald-400 light:text-emerald-600">98</span>/100
        </span>
      </div>

      <ul className="divide-y divide-line font-mono text-[12px]">
        <li className="flex items-center justify-between px-4 py-2.5">
          <span className="text-muted">Prompt Guard</span>
          <span className="flex items-center gap-2 text-fg">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            Active
          </span>
        </li>
        <li className="flex items-center justify-between px-4 py-2.5">
          <span className="text-muted">Data Leak</span>
          <span className="text-fg">0%</span>
        </li>
        <li className="flex items-center justify-between px-4 py-2.5">
          <span className="text-muted">Compliance</span>
          <span className="inline-flex items-center gap-1 rounded border border-emerald-500/25 bg-emerald-500/10 px-1.5 py-0.5 text-[11px] text-emerald-400 light:text-emerald-600">
            <Check className="size-3" /> Verified
          </span>
        </li>
      </ul>

      <div className="border-t border-line px-4 py-3">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">Injection blocked · 24h</p>
            <p className="mt-1 text-lg font-semibold tabular-nums tracking-tight text-fg">{blocked.toLocaleString(t.num)}</p>
          </div>
          <div className="flex h-9 items-end gap-[3px]" aria-hidden>
            {bars.map((h, i) => (
              <motion.span
                key={i}
                layout
                className={cn("w-1 rounded-sm", i === bars.length - 1 ? "bg-emerald-400" : "bg-ink/15")}
                animate={{ height: `${(h / max) * 100}%` }}
                transition={{ duration: 0.4 }}
              />
            ))}
          </div>
        </div>

        <div className="mt-3">
          <AnimatePresence mode="wait" initial={false}>
            {scan === "idle" && (
              <motion.button
                key="idle"
                type="button"
                onClick={startScan}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-line bg-ink/[0.03] py-2 text-xs font-medium text-fg transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/5"
              >
                <ScanLine className="size-3.5" /> {t.run}
              </motion.button>
            )}
            {scan === "scanning" && (
              <motion.div key="scan" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-1">
                <div className="flex justify-between font-mono text-[11px] text-muted">
                  <span>{t.scanning}</span>
                  <span className="tabular-nums">{Math.round(progress)}%</span>
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-ink/5">
                  <div className="h-full rounded-full bg-emerald-400 transition-[width] duration-100" style={{ width: `${progress}%` }} />
                </div>
              </motion.div>
            )}
            {scan === "clean" && (
              <motion.button
                key="clean"
                type="button"
                onClick={startScan}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 py-2 font-mono text-[11px] text-emerald-400 light:text-emerald-600"
                title={t.rerun}
              >
                <Check className="size-3.5" /> {t.clean}
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
