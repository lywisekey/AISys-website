"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, LoaderCircle } from "lucide-react";
import { useLang } from "@/components/I18nProvider";
import type { L10n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Panel, SceneFrame, type SceneStep } from "./SceneFrame";

const T = {
  en: {
    title: "software factory · live",
    steps: [
      { label: "CTO takes the request, splits tasks", ms: 2800 },
      { label: "BA writes the spec, Designer does the UI", ms: 3000 },
      { label: "Backend & Frontend write the code", ms: 3000 },
      { label: "Reviewer checks code, QA runs e2e", ms: 3200 },
      { label: "DevOps deploys to staging", ms: 3000 },
    ] as SceneStep[],
    chart: "Agent team",
    feed: "Recent activity",
    done: "Tasks done",
    items: [
      [{ who: "CTO", text: "Split “Online booking page” into 5 tasks", tag: "SF-120" }],
      [
        { who: "BA", text: "Attached spec.md · 12 acceptance criteria", tag: "SF-121" },
        { who: "Designer", text: "Attached 3 mockups + DESIGN.md", tag: "SF-122" },
      ],
      [
        { who: "Backend", text: "Opened PR #48 · booking & reminder API", tag: "SF-123" },
        { who: "Frontend", text: "Opened PR #49 · booking screen", tag: "SF-124" },
      ],
      [
        { who: "Reviewer", text: "2 security comments → fixed, approved", tag: "PR #48" },
        { who: "QA", text: "24/24 e2e tests passed · 6 screenshots", tag: "SF-125" },
      ],
      [{ who: "DevOps", text: "Deployed to staging · 1m42s", tag: "SF-126" }],
    ] as FeedItem[][],
  },
  vi: {
    title: "software factory · live",
    steps: [
      { label: "CTO nhận yêu cầu, tách task", ms: 2800 },
      { label: "BA viết spec, Designer làm giao diện", ms: 3000 },
      { label: "Backend & Frontend lập trình", ms: 3000 },
      { label: "Reviewer soát code, QA chạy e2e", ms: 3200 },
      { label: "DevOps deploy môi trường thử", ms: 3000 },
    ] as SceneStep[],
    chart: "Sơ đồ đội agent",
    feed: "Hoạt động gần đây",
    done: "Task xong",
    items: [
      [{ who: "CTO", text: "Tách “Trang đặt lịch online” thành 5 task", tag: "SF-120" }],
      [
        { who: "BA", text: "Đính kèm spec.md · 12 tiêu chí nghiệm thu", tag: "SF-121" },
        { who: "Designer", text: "Đính kèm 3 mockup + DESIGN.md", tag: "SF-122" },
      ],
      [
        { who: "Backend", text: "Mở PR #48 · API đặt lịch & nhắc hẹn", tag: "SF-123" },
        { who: "Frontend", text: "Mở PR #49 · màn hình đặt lịch", tag: "SF-124" },
      ],
      [
        { who: "Reviewer", text: "2 góp ý bảo mật → đã sửa, approve", tag: "PR #48" },
        { who: "QA", text: "24/24 test e2e đạt · 6 ảnh chụp", tag: "SF-125" },
      ],
      [{ who: "DevOps", text: "Deploy staging thành công · 1m42s", tag: "SF-126" }],
    ] as FeedItem[][],
  },
};

type FeedItem = { who: string; text: string; tag?: string };

type Agent = { name: string; role: L10n; color: string };
const CTO: Agent = { name: "CTO", role: { en: "Orchestrates", vi: "Điều phối" }, color: "#3B82F6" };
const ROW1: Agent[] = [
  { name: "BA", role: { en: "Requirements", vi: "Yêu cầu" }, color: "#EC4899" },
  { name: "Designer", role: { en: "UI/UX", vi: "UI/UX" }, color: "#F97316" },
  { name: "Backend", role: { en: "API", vi: "API" }, color: "#E11D48" },
  { name: "Frontend", role: { en: "Web", vi: "Web" }, color: "#10B981" },
];
const ROW2: Agent[] = [
  { name: "Reviewer", role: { en: "Code & security", vi: "Code & bảo mật" }, color: "#8B5CF6" },
  { name: "QA", role: { en: "Testing", vi: "Kiểm thử" }, color: "#A855F7" },
  { name: "DevOps", role: { en: "Infrastructure", vi: "Hạ tầng" }, color: "#14B8A6" },
];

const ACTIVE = [["CTO"], ["BA", "Designer"], ["Backend", "Frontend"], ["Reviewer", "QA"], ["DevOps"]];

const ALL = [CTO, ...ROW1, ...ROW2];
const colorOf = (n: string) => ALL.find((a) => a.name === n)?.color ?? "#888";

function statusOf(name: string, phase: number) {
  if (ACTIVE[phase].includes(name)) return "working";
  if (ACTIVE.slice(0, phase).some((g) => g.includes(name))) return "done";
  return "idle";
}

function AgentChip({ a, phase }: { a: Agent; phase: number }) {
  const lang = useLang();
  const s = statusOf(a.name, phase);
  return (
    <motion.div
      animate={{ y: s === "working" ? -2 : 0 }}
      className={cn(
        "flex min-w-0 items-center gap-2 rounded-lg border bg-bg/60 px-2 py-2 transition-colors duration-300 sm:px-2.5",
        s === "working" ? "border-transparent" : "border-line",
      )}
      style={s === "working" ? { boxShadow: `0 0 0 1.5px ${a.color}` } : undefined}
    >
      <span
        className="flex size-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
        style={{ backgroundColor: a.color, opacity: s === "idle" ? 0.45 : 1 }}
      >
        {a.name[0]}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-medium text-fg">{a.name}</span>
        <span className="hidden truncate text-[10px] text-subtle sm:block">{a.role[lang]}</span>
      </span>
      {s === "working" ? (
        <LoaderCircle className="size-3.5 shrink-0 animate-spin" style={{ color: a.color }} />
      ) : s === "done" ? (
        <Check className="size-3.5 shrink-0 text-success" />
      ) : (
        <span className="size-1.5 shrink-0 rounded-full bg-ink/20" />
      )}
    </motion.div>
  );
}

export function FactoryScene({ tint }: { tint: string }) {
  const t = T[useLang()];
  return (
    <SceneFrame title={t.title} steps={t.steps} tint={tint}>
      {(phase) => {
        const feed = t.items.slice(0, phase + 1).flat().reverse().slice(0, 5);
        return (
          <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
            {/* org chart */}
            <div className="rounded-xl border border-line bg-bg/40 p-3 sm:p-4">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-subtle">{t.chart}</p>
              <div className="mx-auto w-full max-w-[220px]">
                <AgentChip a={CTO} phase={phase} />
              </div>
              <div aria-hidden className="mx-auto h-4 w-px bg-line" />
              <div aria-hidden className="mx-[12.5%] h-px bg-line" />
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
                {ROW1.map((a) => (
                  <AgentChip key={a.name} a={a} phase={phase} />
                ))}
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {ROW2.map((a) => (
                  <AgentChip key={a.name} a={a} phase={phase} />
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3 border-t border-line pt-3 font-mono text-[11px] text-subtle">
                <span>
                  {t.done} <span className="text-fg">{[0, 1, 3, 5, 7][phase]}</span>/8
                </span>
                <span className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
                  <motion.span
                    className="block h-full rounded-full"
                    style={{ backgroundColor: tint }}
                    animate={{ width: `${([0, 1, 3, 5, 7][phase] / 8) * 100}%` }}
                    transition={{ duration: 0.6 }}
                  />
                </span>
              </div>
            </div>

            {/* activity */}
            <Panel label={t.feed} className="h-[340px] overflow-hidden sm:h-[316px]">
              <ul className="space-y-2">
                <AnimatePresence initial={false}>
                  {feed.map((f) => (
                    <motion.li
                      key={f.who + f.text}
                      layout
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-start gap-2.5 rounded-lg border border-line bg-surface px-3 py-2"
                    >
                      <span
                        className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white"
                        style={{ backgroundColor: colorOf(f.who) }}
                      >
                        {f.who[0]}
                      </span>
                      <span className="min-w-0 flex-1 text-[13px] leading-snug text-fg">
                        <span className="font-medium">{f.who}</span> <span className="text-muted">{f.text}</span>
                      </span>
                      {f.tag && <span className="shrink-0 font-mono text-[10px] text-subtle">{f.tag}</span>}
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </Panel>
          </div>
        );
      }}
    </SceneFrame>
  );
}
