"use client";

import { LayoutGroup, motion } from "framer-motion";
import { Check, FileText, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useLang } from "@/components/I18nProvider";
import { cn } from "@/lib/utils";
import { Panel, SceneFrame, type SceneStep, Stagger, Swap } from "./SceneFrame";

const T = {
  en: {
    steps: [
      { label: "Find opportunities in Search Console", ms: 2800 },
      { label: "Plan & write the article", ms: 3000 },
      { label: "Quality Gate scores it", ms: 3400 },
      { label: "Approve & publish to the CMS", ms: 3000 },
      { label: "Track indexing & rankings", ms: 3800 },
    ] as SceneStep[],
    columns: ["Opportunity", "Writing", "Quality Gate", "Review", "Published"],
    criteria: [
      ["Matches search intent", 92],
      ["Entities vs top 10", 84],
      ["Readability & structure", 88],
      ["E-E-A-T & sources", 81],
    ] as [string, number][],
    threshold: "threshold",
    cardShort: "Spa",
    cardTitle: "Spa booking software",
    cardMeta: "New post · 1,800 words",
    oppLabel: "SEO opportunity · Search Console, 28 days",
    oppQuery: "“spa booking software” is at position 11",
    oppNote: "No in-depth page yet, and the top 3 competitors all have a guide.",
    estimate: "Estimated gain",
    perMonth: "clicks/month",
    writingLabel: "Writing · in your brand voice",
    writingTags: ["3 real sources", "2 AI illustrations", "Internal links ×4"],
    factCheck: "Fact check & duplication: passed",
    publishLabel: "Approve & publish",
    postTitle: "Spa booking software: how to choose and roll it out in 2027",
    postSlug: "/spa-booking-software · WordPress",
    publishChecks: ["Approved by an editor", "Published to WordPress", "SEO title, meta, JSON-LD", "Sitemap & IndexNow sent"],
    perfLabel: "Performance after publishing",
    perf: "Position 11 → 4 in 30 days",
    days: ["Day 3", "Day 7", "Day 14"],
    indexed: "indexed",
  },
  vi: {
    steps: [
      { label: "Tìm cơ hội từ Search Console", ms: 2800 },
      { label: "Lên kế hoạch & viết bài", ms: 3000 },
      { label: "Quality Gate chấm điểm", ms: 3400 },
      { label: "Duyệt & đăng lên CMS", ms: 3000 },
      { label: "Theo dõi index & thứ hạng", ms: 3800 },
    ] as SceneStep[],
    columns: ["Cơ hội", "Đang viết", "Quality Gate", "Chờ duyệt", "Đã đăng"],
    criteria: [
      ["Đúng ý định tìm kiếm", 92],
      ["Thực thể so với top 10", 84],
      ["Dễ đọc & cấu trúc", 88],
      ["E-E-A-T & nguồn", 81],
    ] as [string, number][],
    threshold: "ngưỡng",
    cardShort: "Spa",
    cardTitle: "Phần mềm đặt lịch spa",
    cardMeta: "Bài mới · 1.800 từ",
    oppLabel: "Cơ hội SEO · Search Console 28 ngày",
    oppQuery: "“phần mềm đặt lịch spa” đang ở vị trí 11",
    oppNote: "Chưa có trang chuyên sâu, đối thủ top 3 đều có bài hướng dẫn.",
    estimate: "Ước tính thêm",
    perMonth: "click/tháng",
    writingLabel: "Đang viết · theo giọng thương hiệu",
    writingTags: ["3 nguồn tham khảo thật", "2 ảnh minh hoạ AI", "Liên kết nội bộ ×4"],
    factCheck: "Kiểm chứng sự thật & trùng lặp: đạt",
    publishLabel: "Duyệt & đăng",
    postTitle: "Phần mềm đặt lịch spa: hướng dẫn chọn & triển khai 2027",
    postSlug: "/phan-mem-dat-lich-spa · WordPress",
    publishChecks: ["Biên tập viên đã duyệt", "Đăng lên WordPress", "SEO title, meta, JSON-LD", "Gửi sitemap & IndexNow"],
    perfLabel: "Hiệu quả sau khi đăng",
    perf: "Vị trí 11 → 4 sau 30 ngày",
    days: ["Ngày 3", "Ngày 7", "Ngày 14"],
    indexed: "đã index",
  },
};

/** Thứ hạng theo ngày sau khi đăng (vị trí càng nhỏ càng tốt) */
const RANKS = [11, 11, 10, 9, 9, 7, 6, 6, 5, 4];

function CountUp({ to, ms = 1200 }: { to: number; ms?: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, ms]);
  return <>{v}</>;
}

function ScoreRing({ score, threshold, tint }: { score: number; threshold: number; tint: string }) {
  const lang = useLang();
  const r = 34;
  const c = 2 * Math.PI * r;
  const tAngle = (threshold / 100) * 360 - 90;
  const tx = 40 + r * Math.cos((tAngle * Math.PI) / 180);
  const ty = 40 + r * Math.sin((tAngle * Math.PI) / 180);
  return (
    <div className="relative size-24 shrink-0">
      <svg viewBox="0 0 80 80" className="size-full -rotate-90">
        <circle cx="40" cy="40" r={r} fill="none" strokeWidth="7" style={{ stroke: "color-mix(in srgb, var(--ink) 10%, transparent)" }} />
        <motion.circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          stroke={tint}
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - score / 100) }}
          transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
        />
      </svg>
      <svg viewBox="0 0 80 80" className="pointer-events-none absolute inset-0 size-full">
        <circle cx={tx} cy={ty} r="3" className="fill-fg" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-semibold tabular-nums text-fg">
          <CountUp to={score} />
        </span>
        <span className="font-mono text-[9px] text-subtle">
          {T[lang].threshold} {threshold}
        </span>
      </div>
    </div>
  );
}

function RankChart({ tint }: { tint: string }) {
  const w = 280;
  const h = 96;
  const x = (i: number) => 8 + (i / (RANKS.length - 1)) * (w - 16);
  const y = (r: number) => 8 + ((r - 1) / 11) * (h - 16);
  const d = RANKS.map((r, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(r).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-24 w-full" preserveAspectRatio="none">
      <line x1="0" x2={w} y1={y(10)} y2={y(10)} strokeDasharray="3 4" style={{ stroke: "color-mix(in srgb, var(--ink) 18%, transparent)" }} />
      <motion.path
        d={d}
        fill="none"
        stroke={tint}
        strokeWidth="2.5"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function SeoScene({ tint }: { tint: string }) {
  const t = T[useLang()];
  return (
    <SceneFrame title="seo autopilot · Level 2 · Co-pilot" steps={t.steps} tint={tint}>
      {(phase) => (
        <div className="space-y-5">
          {/* kanban lane */}
          <LayoutGroup>
            <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
              {t.columns.map((c, i) => (
                <div key={c} className="min-w-0 rounded-lg border border-line bg-bg/40 p-1.5 sm:p-2">
                  <p className={cn("truncate font-mono text-[9px] uppercase tracking-wide sm:text-[10px]", i === phase ? "text-fg" : "text-subtle")}>{c}</p>
                  <div className="mt-2 h-12 sm:h-14">
                    {i === phase && (
                      <motion.div
                        layoutId="seo-card"
                        transition={{ type: "spring", stiffness: 260, damping: 28 }}
                        className="flex h-full flex-col justify-between rounded-md border-l-2 bg-surface px-1.5 py-1 sm:px-2 sm:py-1.5"
                        style={{ borderLeftColor: tint, boxShadow: "0 0 0 1px var(--line)" }}
                      >
                        <span className="line-clamp-2 text-[10px] font-medium leading-tight text-fg sm:text-[11px]">
                          <span className="sm:hidden">{t.cardShort}</span>
                          <span className="hidden sm:inline">{t.cardTitle}</span>
                        </span>
                        <span className="hidden font-mono text-[9px] text-subtle sm:block">{t.cardMeta}</span>
                      </motion.div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </LayoutGroup>

          {/* detail */}
          <div className="min-h-[330px] sm:min-h-[210px]">
            <Swap k={phase}>
              {phase === 0 && (
                <Panel label={t.oppLabel}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider" style={{ color: tint }}>
                        Striking distance
                      </p>
                      <p className="mt-1 text-sm font-medium text-fg">{t.oppQuery}</p>
                      <p className="mt-1 text-sm text-muted">{t.oppNote}</p>
                    </div>
                    <div className="rounded-lg border border-line px-3 py-2 text-right">
                      <p className="text-[10px] text-subtle">{t.estimate}</p>
                      <p className="text-lg font-semibold text-fg">
                        +<CountUp to={320} /> <span className="text-xs font-normal text-subtle">{t.perMonth}</span>
                      </p>
                    </div>
                  </div>
                </Panel>
              )}
              {phase === 1 && (
                <Panel label={t.writingLabel}>
                  <div className="space-y-2">
                    {[100, 92, 96, 70, 88, 60].map((w, i) => (
                      <motion.span
                        key={i}
                        className="block h-2 rounded-full bg-ink/10"
                        initial={{ width: 0 }}
                        animate={{ width: `${w}%` }}
                        transition={{ delay: i * 0.35, duration: 0.5 }}
                      />
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[10px] text-subtle">
                    {t.writingTags.map((x) => (
                      <span key={x} className="rounded border border-line px-1.5 py-0.5">
                        {x}
                      </span>
                    ))}
                  </div>
                </Panel>
              )}
              {phase === 2 && (
                <Panel label="Quality Gate">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <ScoreRing score={86} threshold={80} tint={tint} />
                    <ul className="flex-1 space-y-2">
                      {t.criteria.map(([k, v], i) => (
                        <li key={k} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 text-xs">
                          <span className="text-muted">{k}</span>
                          <span className="font-mono tabular-nums text-fg">{v}</span>
                          <span className="col-span-2 h-1 overflow-hidden rounded-full bg-ink/10">
                            <motion.span
                              className="block h-full rounded-full"
                              style={{ backgroundColor: tint }}
                              initial={{ width: 0 }}
                              animate={{ width: `${v}%` }}
                              transition={{ delay: 0.2 + i * 0.15, duration: 0.8 }}
                            />
                          </span>
                        </li>
                      ))}
                      <li className="flex items-center gap-1.5 pt-1 text-xs font-medium text-success">
                        <Check className="size-3.5" /> {t.factCheck}
                      </li>
                    </ul>
                  </div>
                </Panel>
              )}
              {phase === 3 && (
                <Panel label={t.publishLabel}>
                  <div className="flex items-start gap-3">
                    <FileText className="mt-0.5 size-5 shrink-0 text-subtle" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-fg">{t.postTitle}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-subtle">{t.postSlug}</p>
                    </div>
                  </div>
                  <Stagger gap={0.45} className="mt-4 grid gap-1.5 text-sm text-muted sm:grid-cols-2">
                    {t.publishChecks.map((x) => (
                      <span key={x} className="flex items-center gap-2">
                        <Check className="size-3.5 text-success" /> {x}
                      </span>
                    ))}
                  </Stagger>
                </Panel>
              )}
              {phase === 4 && (
                <Panel label={t.perfLabel}>
                  <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                    <div>
                      <p className="flex items-center gap-2 text-sm text-fg">
                        <TrendingUp className="size-4 text-success" /> {t.perf}
                      </p>
                      <RankChart tint={tint} />
                    </div>
                    <Stagger gap={0.5} className="flex gap-2 sm:flex-col">
                      {t.days.map((d) => (
                        <span key={d} className="flex items-center gap-1.5 rounded-md border border-line px-2 py-1 font-mono text-[11px] text-fg">
                          <Check className="size-3 text-success" /> {d} · {t.indexed}
                        </span>
                      ))}
                    </Stagger>
                  </div>
                </Panel>
              )}
            </Swap>
          </div>
        </div>
      )}
    </SceneFrame>
  );
}
