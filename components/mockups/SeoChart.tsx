"use client";

import { AnimatePresence, motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { useId, useMemo, useState, type MouseEvent } from "react";
import { useLang } from "@/components/I18nProvider";
import type { L10n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const W = 480;
const H = 180;
const PAD_T = 18;
const PAD_B = 8;

const T: L10n<{ months: string[]; units: Record<"organic" | "ai", string>; tabs: string; num: string; sample: string }> = {
  en: {
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    units: { organic: "visits", ai: "AI citations" },
    tabs: "Choose growth channel",
    num: "en-US",
    sample: "Sample data",
  },
  vi: {
    months: ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"],
    units: { organic: "lượt truy cập", ai: "trích dẫn AI" },
    tabs: "Chọn kênh tăng trưởng",
    num: "vi-VN",
    sample: "Số liệu mẫu",
  },
};

const SERIES = {
  organic: {
    label: "Google Organic",
    badge: "+240% Organic Traffic",
    data: [12000, 13400, 14800, 18900, 21500, 24200, 28700, 31000, 33800, 36400, 39200, 40800],
  },
  ai: {
    label: "AI Search (GEO/AEO)",
    badge: "+18× AI Citations",
    data: [120, 160, 210, 320, 460, 610, 820, 1010, 1290, 1530, 1820, 2180],
  },
} as const;

type SeriesKey = keyof typeof SERIES;

type Pt = { x: number; y: number };

function toPoints(data: readonly number[]): Pt[] {
  const max = Math.max(...data) * 1.08;
  return data.map((v, i) => ({
    x: (i / (data.length - 1)) * W,
    y: H - PAD_B - (v / max) * (H - PAD_T - PAD_B),
  }));
}

/** Catmull-Rom → cubic Bézier để có đường cong mượt */
function smoothPath(pts: Pt[]) {
  let d = `M ${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x},${c1y} ${c2x},${c2y} ${p2.x},${p2.y}`;
  }
  return d;
}

export function SeoChart() {
  const t = T[useLang()];
  const MONTHS = t.months;
  const uid = useId().replace(/:/g, "");
  const [series, setSeries] = useState<SeriesKey>("organic");
  const [hover, setHover] = useState<number | null>(null);

  const s = SERIES[series];
  const pts = useMemo(() => toPoints(s.data), [s]);
  const line = useMemo(() => smoothPath(pts), [pts]);
  const area = `${line} L ${W},${H} L 0,${H} Z`;

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - r.left) / r.width;
    setHover(Math.max(0, Math.min(pts.length - 1, Math.round(ratio * (pts.length - 1)))));
  };

  const hp = hover !== null ? pts[hover] : null;

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-bg/70">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div role="tablist" aria-label={t.tabs} className="flex rounded-lg border border-line bg-ink/[0.02] p-0.5">
          {(Object.keys(SERIES) as SeriesKey[]).map((k) => (
            <button
              key={k}
              role="tab"
              type="button"
              aria-selected={series === k}
              onClick={() => setSeries(k)}
              className={cn(
                "relative rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors",
                series === k ? "text-fg" : "text-subtle hover:text-muted",
              )}
            >
              {series === k && (
                <motion.span layoutId={`seo-tab-${uid}`} className="absolute inset-0 rounded-md bg-ink/[0.07]" transition={{ duration: 0.25 }} />
              )}
              <span className="relative">{SERIES[k].label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.span
            key={s.badge}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-300 light:text-cyan-700"
          >
            <TrendingUp className="size-3" /> {s.badge} · {t.sample}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="px-4 pb-3 pt-4">
        <div className="relative h-40 w-full cursor-crosshair sm:h-44" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
            <defs>
              <clipPath id={`reveal-${uid}`}>
                <motion.rect
                  x="0"
                  y="-20"
                  height={H + 40}
                  initial={{ width: 0 }}
                  whileInView={{ width: W }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
                />
              </clipPath>
            </defs>

            {[0.25, 0.5, 0.75].map((f) => (
              <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} style={{ stroke: "color-mix(in srgb, var(--ink) 5%, transparent)" }} vectorEffect="non-scaling-stroke" />
            ))}

            <g clipPath={`url(#reveal-${uid})`}>
              <motion.path initial={false} animate={{ d: area }} transition={{ duration: 0.6, ease: "easeInOut" }} fill="var(--accent)" fillOpacity={0.1} />
              <motion.path
                initial={false}
                animate={{ d: line }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                fill="none"
                stroke="var(--accent)"
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
              />
            </g>

            {hp && (
              <line x1={hp.x} x2={hp.x} y1={0} y2={H} style={{ stroke: "color-mix(in srgb, var(--ink) 15%, transparent)" }} strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
            )}
          </svg>

          {/* hover dot + tooltip (HTML để không bị méo theo tỉ lệ SVG) */}
          {hp && hover !== null && (
            <>
              <span
                className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-bg bg-cyan-300"
                style={{ left: `${(hp.x / W) * 100}%`, top: `${(hp.y / H) * 100}%` }}
              />
              <div
                className={cn(
                  "pointer-events-none absolute z-10 -translate-y-[calc(100%+12px)] whitespace-nowrap rounded-md border border-line bg-surface-2 px-2 py-1 font-mono text-[10px] shadow-lg",
                  hover > pts.length / 2 ? "-translate-x-full" : "",
                )}
                style={{ left: `${(hp.x / W) * 100}%`, top: `${(hp.y / H) * 100}%` }}
              >
                <span className="text-subtle">{MONTHS[hover]} · </span>
                <span className="text-fg">{s.data[hover].toLocaleString(t.num)}</span>
                <span className="text-subtle"> {t.units[series]}</span>
              </div>
            </>
          )}
        </div>

        <div className="mt-2 flex justify-between font-mono text-[10px] text-subtle">
          {MONTHS.filter((_, i) => i % 3 === 0 || i === MONTHS.length - 1).map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
