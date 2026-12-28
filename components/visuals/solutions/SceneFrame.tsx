"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useLang } from "@/components/I18nProvider";
import { WindowChrome } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export type SceneStep = { label: string; ms: number };
export type StepState = "pending" | "active" | "done";

export const stateOf = (i: number, phase: number): StepState => (phase > i ? "done" : phase === i ? "active" : "pending");

/**
 * Khung cho một cảnh mô phỏng: tự chạy lần lượt các bước khi nằm trong khung nhìn,
 * tạm dừng khi rê chuột, bấm vào từng bước để xem lại. Người dùng bật "giảm chuyển động" thì không tự chạy.
 */
export function SceneFrame({
  title,
  steps,
  tint,
  children,
}: {
  title: string;
  steps: SceneStep[];
  tint: string;
  children: (phase: number) => ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-120px" });
  const reduce = useReducedMotion();
  const lang = useLang();
  const [phase, setPhase] = useState(0);
  const [hover, setHover] = useState(false);
  const running = inView && !reduce && !hover;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setPhase((p) => (p + 1) % steps.length), steps[phase].ms);
    return () => window.clearTimeout(t);
  }, [running, phase, steps]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="overflow-hidden rounded-2xl border border-line bg-surface"
    >
      <WindowChrome
        title={title}
        right={
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-subtle">
            <span className={cn("size-1.5 rounded-full", running ? "animate-pulse" : "opacity-40")} style={{ backgroundColor: tint }} />
            {running ? "live" : "paused"}
          </span>
        }
      />

      <div className="p-4 sm:p-6">{children(phase)}</div>

      {/* step bar */}
      <div className="border-t border-line">
        <p className="flex items-center gap-2 px-4 py-3 text-sm text-fg md:hidden">
          <span className="font-mono text-xs text-muted">
            {phase + 1}/{steps.length}
          </span>
          {steps[phase].label}
        </p>
        <ol className="grid grid-cols-5 gap-px bg-line md:gap-px" aria-label={lang === "vi" ? "Các bước mô phỏng" : "Simulation steps"}>
          {steps.map((s, i) => {
            const st = stateOf(i, phase);
            return (
              <li key={s.label} className="bg-surface">
                <button
                  type="button"
                  onClick={() => setPhase(i)}
                  // nhãn chữ bị ẩn dưới md nên nút cần tên riêng cho trình đọc màn hình (Lighthouse button-name)
                  aria-label={`${i + 1}. ${s.label}`}
                  aria-current={st === "active" ? "step" : undefined}
                  className={cn(
                    "group flex h-full w-full flex-col gap-2 px-3 py-2 text-left transition-colors md:py-3",
                    st === "active" ? "bg-ink/[0.03]" : "hover:bg-ink/[0.02]",
                  )}
                >
                  <span className="relative block h-0.5 w-full overflow-hidden rounded-full bg-ink/10">
                    {st === "done" && <span className="absolute inset-0" style={{ backgroundColor: tint }} />}
                    {st === "active" && (
                      <span
                        key={`${phase}-${i}`}
                        className="scene-progress absolute inset-0"
                        style={{
                          backgroundColor: tint,
                          animationDuration: `${s.ms}ms`,
                          animationPlayState: running ? "running" : "paused",
                        }}
                      />
                    )}
                  </span>
                  <span
                    className={cn(
                      "hidden text-xs leading-snug md:block",
                      st === "active" ? "text-fg" : "text-muted group-hover:text-fg",
                    )}
                  >
                    <span className="font-mono">{String(i + 1).padStart(2, "0")}</span> {s.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/** Vùng nội dung đổi theo bước, có hiệu ứng chuyển. */
export function Swap({ k, children, className }: { k: number | string; children: ReactNode; className?: string }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={k}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/** Danh sách hiện lần lượt từng dòng. */
export function Stagger({ children, gap = 0.35, className }: { children: ReactNode[]; gap?: number; className?: string }) {
  return (
    <motion.ul
      className={className}
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: gap, delayChildren: 0.15 } } }}
    >
      {children.map((c, i) => (
        <motion.li key={i} variants={{ hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0 } }}>
          {c}
        </motion.li>
      ))}
    </motion.ul>
  );
}

/** Đường nối giữa hai nút, có chấm chạy khi đang truyền. */
export function Connector({ state, tint, vertical }: { state: StepState; tint: string; vertical?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn("relative shrink-0", vertical ? "mx-auto h-5 w-px" : "h-px min-w-6 flex-1")}
      style={{
        backgroundColor: state === "pending" ? "color-mix(in srgb, var(--ink) 12%, transparent)" : tint,
        opacity: state === "pending" ? 1 : 0.7,
      }}
    >
      {state === "active" && !vertical && (
        <span className="scene-travel absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ backgroundColor: tint }} />
      )}
    </span>
  );
}

export function Panel({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-xl border border-line bg-bg/60 p-4", className)}>
      <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-subtle">{label}</p>
      {children}
    </div>
  );
}
