"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { useHref } from "@/components/I18nProvider";
import { products } from "@/lib/site";
import { useElementSize, useMediaQuery } from "@/lib/hooks";
import { cn } from "@/lib/utils";

/** Vị trí 4 node (tỉ lệ theo khung). Mobile: xếp trên/dưới lõi; Desktop: 4 góc. */
const DESKTOP = [
  { x: 0.15, y: 0.25 },
  { x: 0.85, y: 0.25 },
  { x: 0.15, y: 0.75 },
  { x: 0.85, y: 0.75 },
];
const MOBILE = [
  { x: 0.26, y: 0.13 },
  { x: 0.74, y: 0.13 },
  { x: 0.26, y: 0.87 },
  { x: 0.74, y: 0.87 },
];

const pct = (n: number) => `${n * 100}%`;

export function ArchitectureDiagram() {
  const [ref, { width, height }] = useElementSize<HTMLDivElement>();
  const isDesktop = useMediaQuery("(min-width: 640px)");
  const [active, setActive] = useState<number | null>(null);
  const href = useHref();

  const layout = isDesktop ? DESKTOP : MOBILE;
  const cx = width / 2;
  const cy = height / 2;

  const paths = layout.map(({ x, y }) => {
    const nx = x * width;
    const ny = y * height;
    if (isDesktop) {
      const mx = (cx + nx) / 2;
      return `M ${cx} ${cy} C ${mx} ${cy}, ${mx} ${ny}, ${nx} ${ny}`;
    }
    const my = (cy + ny) / 2;
    return `M ${cx} ${cy} C ${cx} ${my}, ${nx} ${my}, ${nx} ${ny}`;
  });

  return (
    <div
      ref={ref}
      className="relative mx-auto aspect-[4/5] w-full max-w-5xl overflow-hidden rounded-3xl border border-line bg-surface/60 sm:aspect-[16/8] lg:aspect-[16/7]"
    >
      {/* subtle backdrop */}
      <div aria-hidden className="bg-dots absolute inset-0" />

      {/* connection lines */}
      {width > 0 && (
        <svg className="absolute inset-0" width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden>
          {paths.map((d, i) => {
            const isOn = active === null || active === i;
            return (
              <g key={i} style={{ opacity: isOn ? 1 : 0.25, transition: "opacity 300ms" }}>
                <path d={d} fill="none" style={{ stroke: "color-mix(in srgb, var(--ink) 8%, transparent)" }} strokeWidth={1} />
                <path d={d} fill="none" style={{ stroke: "color-mix(in srgb, var(--accent-soft) 40%, transparent)" }} strokeWidth={1} strokeDasharray="3 6" className="dash-flow" />
                <path
                  d={d}
                  fill="none"
                  stroke={products[i].tint}
                  strokeWidth={active === i ? 2.5 : 1.75}
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="0.16 0.84"
                  className="comet"
                  style={{ animationDelay: `${i * -0.65}s` }}
                />
              </g>
            );
          })}
        </svg>
      )}

      {/* AI core */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative flex size-24 items-center justify-center sm:size-32"
        >
          <span aria-hidden className="ring-pulse absolute inset-0 rounded-full border border-accent/40" />
          <span aria-hidden className="ring-pulse absolute inset-0 rounded-full border border-accent/30 [animation-delay:1.5s]" />
          <span
            aria-hidden
            className="spin-slow absolute inset-0 rounded-full border border-dashed border-accent/70"
          />
          <span className="absolute inset-[3px] rounded-full bg-surface" />
          <span className="absolute inset-2 rounded-full border border-accent/30 bg-accent/[0.08]" />
          <span className="relative flex flex-col items-center text-center">
            <Sparkles className="size-4 text-accent-soft sm:size-5" />
            <span className="mt-1 text-[11px] font-semibold tracking-tight text-fg sm:text-sm">AI Core</span>
            <span className="hidden font-mono text-[9px] text-subtle sm:block">LLM · RAG · Guard</span>
          </span>
        </motion.div>
      </div>

      {/* product nodes */}
      {products.map((p, i) => (
        <div
          key={p.slug}
          className="absolute left-[var(--xm)] top-[var(--ym)] -translate-x-1/2 -translate-y-1/2 sm:left-[var(--xd)] sm:top-[var(--yd)]"
          style={
            {
              "--xm": pct(MOBILE[i].x),
              "--ym": pct(MOBILE[i].y),
              "--xd": pct(DESKTOP[i].x),
              "--yd": pct(DESKTOP[i].y),
            } as CSSProperties
          }
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 + i * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <Link
              href={href(p.href)}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className={cn(
                "group flex w-[148px] items-center gap-2.5 rounded-xl border bg-surface/90 p-2.5 backdrop-blur-md transition-all duration-300 sm:w-[212px] sm:p-3",
                active === i ? "border-[var(--tint)]" : "border-line hover:border-ink/15",
              )}
              style={{ "--tint": p.tint } as CSSProperties}
            >
              <span
                className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-ink/[0.03] sm:size-9"
                style={{ color: p.tint }}
              >
                <p.icon className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-[12px] font-medium leading-tight text-fg sm:truncate sm:text-[13px]">{p.name}</span>
                <span className="mt-1 flex items-center gap-1.5 whitespace-nowrap font-mono text-[10px] uppercase tracking-wider text-subtle">
                  <span className="size-1.5 rounded-full bg-success" />
                  {p.label}
                </span>
              </span>
            </Link>
          </motion.div>
        </div>
      ))}

      {/* status bar */}
      <div className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 items-center gap-4 rounded-full border border-line bg-bg/70 px-4 py-1.5 font-mono text-[11px] text-subtle backdrop-blur sm:flex">
        <span className="flex items-center gap-1.5">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-success" />
          </span>
          4/4 modules online
        </span>
        <span className="text-ink/15">|</span>
        <span>p95 latency 120ms</span>
        <span className="text-ink/15">|</span>
        <span>uptime 99.98%</span>
      </div>
    </div>
  );
}
