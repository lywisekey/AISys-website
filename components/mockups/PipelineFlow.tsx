"use client";

import { motion, useInView } from "framer-motion";
import { Check, FileText, FlaskConical, Rocket, Sparkles, type LucideIcon } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import { WindowChrome } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

const STAGES: { key: string; icon: LucideIcon; log: string }[] = [
  { key: "Spec", icon: FileText, log: "12 user stories · acceptance criteria chuẩn hóa" },
  { key: "AI Build", icon: Sparkles, log: "3.420 dòng mã · 100% được review" },
  { key: "Auto Test", icon: FlaskConical, log: "486/486 test passed · coverage 92%" },
  { key: "Deploy", icon: Rocket, log: "v2.14.0 → production · zero downtime" },
];

export function PipelineFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || paused) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % STAGES.length), 1500);
    return () => window.clearInterval(id);
  }, [inView, paused]);

  const current = STAGES[active];

  return (
    <div ref={ref} className="overflow-hidden rounded-xl border border-line bg-bg/70" onMouseLeave={() => setPaused(false)}>
      <WindowChrome title="factory/pipeline · main" right={<span className="font-mono text-[10px] text-subtle">#1482</span>} />

      <div className="p-4 sm:p-5">
        <div className="flex items-start">
          {STAGES.map((s, i) => {
            const done = i < active;
            const isActive = i === active;
            return (
              <Fragment key={s.key}>
                <button
                  type="button"
                  onMouseEnter={() => {
                    setPaused(true);
                    setActive(i);
                  }}
                  onFocus={() => {
                    setPaused(true);
                    setActive(i);
                  }}
                  onClick={() => setActive(i)}
                  className="group flex w-14 shrink-0 flex-col items-center gap-2 sm:w-16"
                  aria-label={`Giai đoạn ${s.key}`}
                >
                  <span
                    className={cn(
                      "relative flex size-10 items-center justify-center rounded-xl border transition-all duration-300 sm:size-11",
                      isActive
                        ? "border-violet bg-violet text-white"
                        : done
                          ? "border-ink/15 bg-ink/[0.04] text-muted"
                          : "border-line bg-ink/[0.02] text-subtle group-hover:border-ink/15",
                    )}
                  >
                    <s.icon className="size-4" />
                    {done && (
                      <span className="absolute -right-1 -top-1 flex size-3.5 items-center justify-center rounded-full bg-success text-bg">
                        <Check className="size-2.5" strokeWidth={3} />
                      </span>
                    )}
                  </span>
                  <span className={cn("whitespace-nowrap font-mono text-[10px] sm:text-[11px]", isActive ? "text-fg" : "text-subtle")}>
                    {s.key}
                  </span>
                </button>

                {i < STAGES.length - 1 && (
                  <div className="relative mt-5 h-px flex-1 overflow-hidden bg-ink/10 sm:mt-[22px]">
                    {done && <div className="absolute inset-0 bg-violet/40" />}
                    {isActive && (
                      <span
                        key={`beam-${active}`}
                        className="beam absolute inset-y-0 left-0 w-1/3 bg-violet"
                      />
                    )}
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>

        {/* log line */}
        <div className="mt-5 rounded-lg border border-line bg-ink/[0.02] px-3 py-2.5 font-mono text-[11px]">
          <div className="flex items-center gap-2">
            <span className="text-violet">●</span>
            <motion.span key={current.key} initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} className="truncate text-muted">
              <span className="text-fg">{current.key}</span> — {current.log}
            </motion.span>
          </div>
          <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-ink/5">
            <motion.div
              className="h-full rounded-full bg-violet"
              animate={{ width: `${((active + 1) / STAGES.length) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
