"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { Check, LoaderCircle, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/components/I18nProvider";
import { WindowChrome } from "@/components/ui/primitives";
import type { L10n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Copy = { command: string; steps: { label: string; meta: string }[]; replay: string };

const T: L10n<Copy> = {
  en: {
    command: "Summarize Q4 sales from the CRM & post to Slack",
    steps: [
      { label: "Connect to CRM · scope: sales.read", meta: "0.2s" },
      { label: "Query 1,284 Q4 deals", meta: "0.7s" },
      { label: "Build a summary by region", meta: "0.6s" },
      { label: "Post to #sales-leadership", meta: "0.3s" },
    ],
    replay: "Replay the simulation",
  },
  vi: {
    command: "Tổng hợp doanh số Q4 từ CRM & gửi Slack",
    steps: [
      { label: "Kết nối CRM · scope: sales.read", meta: "0.2s" },
      { label: "Truy vấn 1.284 giao dịch Q4", meta: "0.7s" },
      { label: "Tạo báo cáo tóm tắt theo khu vực", meta: "0.6s" },
      { label: "Gửi tới #sales-leadership", meta: "0.3s" },
    ],
    replay: "Chạy lại mô phỏng",
  },
};

const SOURCES = ["CRM", "ERP", "Docs", "Slack"];

type Phase = "idle" | "typing" | "running" | "done";

export function AgentConsole() {
  const t = T[useLang()];
  const COMMAND = t.command;
  const STEPS = t.steps;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const timers = useRef<number[]>([]);

  const [phase, setPhase] = useState<Phase>("idle");
  const [typed, setTyped] = useState(0);
  const [step, setStep] = useState(-1);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const play = useCallback(() => {
    clear();
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));

    at(0, () => {
      setPhase("typing");
      setTyped(0);
      setStep(-1);
    });
    let t = 120;
    for (let i = 1; i <= COMMAND.length; i++) {
      t += 26;
      at(t, () => setTyped(i));
    }
    t += 260;
    at(t, () => {
      setPhase("running");
      setStep(0);
    });
    for (let i = 1; i <= STEPS.length; i++) {
      t += 480;
      at(t, () => {
        if (i === STEPS.length) setPhase("done");
        setStep(i);
      });
    }
  }, [COMMAND, STEPS]);

  useEffect(() => {
    if (!inView) return;
    const id = window.setTimeout(play, 250);
    return () => {
      window.clearTimeout(id);
      clear();
    };
  }, [inView, play]);

  return (
    <div ref={ref} className="overflow-hidden rounded-xl border border-line bg-bg/70">
      <WindowChrome
        title="aisys-agent · sales-ops"
        right={
          <button
            type="button"
            onClick={play}
            disabled={phase === "typing" || phase === "running"}
            className="flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[10px] text-subtle transition-colors hover:bg-ink/5 hover:text-fg disabled:opacity-40"
            aria-label={t.replay}
          >
            <RotateCcw className="size-3" /> replay
          </button>
        }
      />

      <div className="space-y-3 p-4 font-mono text-[12px] leading-relaxed">
        {/* command input */}
        <div className="flex items-start gap-2 rounded-lg border border-line bg-ink/[0.02] px-3 py-2.5">
          <span className="text-accent-soft">›</span>
          <span className="min-h-[1.25rem] text-fg">
            &quot;{COMMAND.slice(0, typed)}
            {phase === "typing" && <span className="caret ml-px inline-block h-3.5 w-[6px] translate-y-0.5 bg-accent-soft" />}
            {typed === COMMAND.length && "\""}
          </span>
        </div>

        {/* steps */}
        <ul className="space-y-1.5">
          {STEPS.map((s, i) => {
            const state = step > i ? "done" : step === i ? "active" : "pending";
            return (
              <li
                key={s.label}
                className={cn(
                  "flex items-center gap-2 transition-opacity duration-300",
                  state === "pending" ? "opacity-30" : "opacity-100",
                )}
              >
                <span className="flex size-4 items-center justify-center">
                  {state === "done" ? (
                    <Check className="size-3.5 text-success" />
                  ) : state === "active" ? (
                    <LoaderCircle className="size-3.5 animate-spin text-accent-soft" />
                  ) : (
                    <span className="size-1.5 rounded-full bg-ink/30" />
                  )}
                </span>
                <span className={cn("truncate", state === "done" ? "text-muted" : "text-fg")}>{s.label}</span>
                <span className="ml-auto shrink-0 text-subtle">{state === "done" ? s.meta : ""}</span>
              </li>
            );
          })}
        </ul>

        {/* result */}
        <div className="flex min-h-[34px] flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
          <div className="flex gap-1.5">
            {SOURCES.map((s) => (
              <span key={s} className="rounded border border-line bg-ink/[0.02] px-1.5 py-0.5 text-[10px] text-subtle">
                {s}
              </span>
            ))}
          </div>
          <AnimatePresence>
            {phase === "done" && (
              <motion.span
                initial={{ opacity: 0, scale: 0.9, y: 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-2.5 py-1 text-[11px] font-medium text-success"
              >
                <Check className="size-3" /> Done (1.8s)
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
