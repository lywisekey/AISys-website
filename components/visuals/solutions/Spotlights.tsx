"use client";

import { motion } from "framer-motion";
import { Bot, Check, LoaderCircle, MessageSquare, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import type { ProductSlug } from "@/lib/site";
import { useLang } from "@/components/I18nProvider";
import { cn } from "@/lib/utils";

/* Các mảnh giao diện nhỏ minh hoạ 2 năng lực nổi bật của mỗi trụ cột (dữ liệu minh hoạ). */

const T = {
  en: {
    versions: {
      handle: "@hr-helper",
      synced: "In sync with v23",
      rows: [
        ["v24", "Draft · new fallback model", true],
        ["v23", "Live · Dec 18", false],
        ["v22", "Restorable", false],
      ] as [string, string, boolean][],
      q: "Do employees on probation get paid leave?",
      a: "Yes, 1 day/month · HR policy, section 4.2",
    },
    builder: {
      chips: ["Model: Claude", "Knowledge base: HR policy", "21 tools", "Budget $50/month", "Channel: Teams"],
      prompt: "Create an agent that answers HR policy questions using internal documents only.",
      working: "Agent Builder is configuring the draft…",
    },
    org: { note: "Work flows down · reports flow up" },
    thread: {
      task: "Online booking screen",
      status: "In review",
      comments: [
        ["Frontend", "Booking screen done, ready for review"],
        ["Reviewer", "Missing permission check in the API, commented on the PR"],
        ["Backend", "Fixed, added authorization tests"],
      ],
    },
    roles: {
      label: "Testing role",
      items: ["Reconnaissance", "Penetration Testing", "API Security Testing", "Cloud Security Audit", "Container Security"],
    },
    graph: { target: "Target" },
    scatter: { chips: ["Striking distance", "Low CTR", "Content decay", "Cannibalization"], band: "position 8–15" },
    calendar: {
      kinds: { new: "New", refresh: "Refresh", onpage: "On-page" },
      cycle: "14-day cycle · max 3 posts/week",
      pending: "Plan awaiting your approval",
    },
  },
  vi: {
    versions: {
      handle: "@ho-tro-nhan-su",
      synced: "Đồng bộ với v23",
      rows: [
        ["v24", "Bản nháp · đổi model dự phòng", true],
        ["v23", "Đang dùng · 18/12", false],
        ["v22", "Khôi phục được", false],
      ] as [string, string, boolean][],
      q: "Nhân viên thử việc được nghỉ phép không?",
      a: "Có, 1 ngày/tháng · Quy chế NS, mục 4.2",
    },
    builder: {
      chips: ["Model: Claude", "Knowledge base: Quy chế", "21 công cụ", "Ngân sách $50/tháng", "Kênh: Teams"],
      prompt: "Tạo agent trả lời câu hỏi về chính sách nhân sự, chỉ dùng tài liệu nội bộ.",
      working: "Agent Builder đang cấu hình bản nháp…",
    },
    org: { note: "Giao việc xuống · báo cáo ngược lên" },
    thread: {
      task: "Màn hình đặt lịch online",
      status: "In review",
      comments: [
        ["Frontend", "Xong màn hình đặt lịch, chờ review"],
        ["Reviewer", "Thiếu kiểm tra quyền ở API, đã comment PR"],
        ["Backend", "Đã sửa, thêm test phân quyền"],
      ],
    },
    roles: {
      label: "Vai trò kiểm thử",
      items: ["Thu thập thông tin", "Penetration Testing", "API Security Testing", "Cloud Security Audit", "Container Security"],
    },
    graph: { target: "Mục tiêu" },
    scatter: { chips: ["Striking distance", "CTR thấp", "Nội dung giảm", "Ăn thịt từ khoá"], band: "vị trí 8–15" },
    calendar: {
      kinds: { new: "Mới", refresh: "Làm mới", onpage: "On-page" },
      cycle: "Chu kỳ 14 ngày · tối đa 3 bài/tuần",
      pending: "Kế hoạch chờ bạn duyệt",
    },
  },
};

const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" as const });

function Frame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div aria-hidden className={cn("mask-fade-b relative h-60 overflow-hidden rounded-xl border border-line bg-bg/60 p-4", className)}>
      {children}
    </div>
  );
}

/* ───────── AI Agents ───────── */
function AgentVersions({ tint }: { tint: string }) {
  const t = T[useLang()].versions;
  return (
    <Frame>
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-fg">{t.handle}</span>
        <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-subtle">{t.synced}</span>
      </div>
      <ul className="mt-3 space-y-1.5 font-mono text-[11px]">
        {t.rows.map(([v, label, draft]) => (
          <li key={v as string} className="flex items-center gap-2 rounded-md border border-line px-2.5 py-1.5">
            <span className={draft ? "text-fg" : "text-subtle"}>{v}</span>
            <span className="truncate text-subtle">{label}</span>
            {draft && <span className="ml-auto size-1.5 rounded-full" style={{ backgroundColor: tint }} />}
          </li>
        ))}
      </ul>
      <div className="mt-3 rounded-lg border border-line p-2.5">
        <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">Test</p>
        <motion.p
          className="mt-1.5 w-fit rounded-md bg-ink/[0.05] px-2 py-1 text-[11px] text-fg"
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={loop(4)}
        >
          {t.q}
        </motion.p>
        <motion.p
          className="mt-1.5 flex w-fit gap-1.5 rounded-md px-2 py-1 text-[11px] text-white"
          style={{ backgroundColor: tint }}
          animate={{ opacity: [0, 0, 1, 1, 0] }}
          transition={{ ...loop(4), times: [0, 0.3, 0.4, 0.9, 1] }}
        >
          <Bot className="size-3 shrink-0" /> {t.a}
        </motion.p>
      </div>
    </Frame>
  );
}

function AgentBuilder({ tint }: { tint: string }) {
  const t = T[useLang()].builder;
  const chips = t.chips;
  return (
    <Frame>
      <div className="flex items-start gap-2 rounded-lg border border-line px-3 py-2.5 text-[12px] text-fg">
        <Sparkles className="mt-0.5 size-3.5 shrink-0" style={{ color: tint }} />
        {t.prompt}
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {chips.map((c, i) => (
          <motion.span
            key={c}
            className="rounded-md border border-line px-2 py-1 font-mono text-[10px] text-fg"
            animate={{ opacity: [0, 1, 1, 0], y: [6, 0, 0, 0] }}
            transition={{ ...loop(5), delay: 0.4 + i * 0.35, times: [0, 0.12, 0.85, 1] }}
          >
            {c}
          </motion.span>
        ))}
      </div>
      <p className="mt-4 flex items-center gap-1.5 font-mono text-[10px] text-subtle">
        <LoaderCircle className="size-3 animate-spin" style={{ color: tint }} /> {t.working}
      </p>
    </Frame>
  );
}

/* ───────── Software Factory ───────── */
function OrgTree({ tint }: { tint: string }) {
  const t = T[useLang()].org;
  const kids = ["BA", "Dev", "QA", "Ops"];
  return (
    <Frame className="flex flex-col items-center">
      <span className="rounded-md border border-line px-3 py-1.5 text-xs font-medium text-fg">CTO</span>
      <svg viewBox="0 0 240 40" className="h-10 w-60">
        {kids.map((_, i) => {
          const x = 30 + i * 60;
          return (
            <g key={i}>
              <path d={`M120 0 V16 H${x} V40`} fill="none" strokeWidth="1" style={{ stroke: "color-mix(in srgb, var(--ink) 18%, transparent)" }} />
              <motion.circle r="2.5" fill={tint} animate={{ offsetDistance: ["0%", "100%"] }} transition={loop(1.6, i * 0.4)} style={{ offsetPath: `path("M120 0 V16 H${x} V40")` }} />
            </g>
          );
        })}
      </svg>
      <div className="grid w-60 grid-cols-4 gap-2">
        {kids.map((k, i) => (
          <motion.span
            key={k}
            className="rounded-md border border-line py-1.5 text-center text-[11px] text-fg"
            animate={{ borderColor: ["var(--line)", tint, "var(--line)"] }}
            transition={loop(1.6, i * 0.4 + 1.2)}
          >
            {k}
          </motion.span>
        ))}
      </div>
      <p className="mt-4 font-mono text-[10px] text-subtle">{t.note}</p>
    </Frame>
  );
}

function TaskThread({ tint }: { tint: string }) {
  const t = T[useLang()].thread;
  const comments = t.comments;
  return (
    <Frame>
      <div className="flex items-center gap-2 text-xs">
        <span className="font-mono text-subtle">SF-124</span>
        <span className="truncate font-medium text-fg">{t.task}</span>
        <span className="ml-auto rounded-full px-2 py-0.5 text-[10px] text-white" style={{ backgroundColor: tint }}>
          {t.status}
        </span>
      </div>
      <ul className="mt-3 space-y-2">
        {comments.map(([who, text], i) => (
          <motion.li
            key={who}
            className="flex gap-2 rounded-lg border border-line px-2.5 py-2 text-[11px]"
            animate={{ opacity: [0, 1, 1, 0], x: [8, 0, 0, 0] }}
            transition={{ ...loop(5.5), delay: i * 0.6, times: [0, 0.1, 0.88, 1] }}
          >
            <MessageSquare className="mt-0.5 size-3 shrink-0 text-subtle" />
            <span>
              <span className="font-medium text-fg">{who}</span> <span className="text-muted">{text}</span>
            </span>
          </motion.li>
        ))}
      </ul>
    </Frame>
  );
}

/* ───────── AI Security ───────── */
function RolePicker({ tint }: { tint: string }) {
  const t = T[useLang()].roles;
  const roles = t.items;
  return (
    <Frame>
      <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">{t.label}</p>
      <ul className="relative mt-2.5 space-y-1">
        <motion.span
          className="absolute inset-x-0 h-8 rounded-md border"
          style={{ borderColor: tint }}
          animate={{ y: [0, 36, 72, 36, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        {roles.map((r) => (
          <li key={r} className="flex h-8 items-center px-2.5 text-[12px] text-fg">
            {r}
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function ExplorationGraph({ tint }: { tint: string }) {
  const t = T[useLang()].graph;
  const intents = [
    [40, 70],
    [120, 60],
    [200, 72],
  ];
  const facts = [
    [20, 130],
    [60, 140],
    [105, 125],
    [140, 145],
    [185, 132],
    [225, 142],
  ];
  return (
    <Frame>
      <svg viewBox="0 0 250 170" className="h-full w-full">
        {intents.map(([x, y], i) => (
          <line key={i} x1="125" y1="16" x2={x} y2={y} strokeWidth="1" style={{ stroke: "color-mix(in srgb, var(--ink) 18%, transparent)" }} />
        ))}
        {facts.map(([x, y], i) => {
          const [ix, iy] = intents[Math.floor(i / 2)];
          return <line key={i} x1={ix} y1={iy} x2={x} y2={y} strokeWidth="1" style={{ stroke: "color-mix(in srgb, var(--ink) 12%, transparent)" }} />;
        })}
        <rect x="95" y="6" width="60" height="20" rx="5" fill={tint} />
        <text x="125" y="19.5" textAnchor="middle" fontSize="9" fill="#fff">
          {t.target}
        </text>
        {intents.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="7" fill="var(--surface)" stroke={tint} strokeWidth="1.5" />
          </g>
        ))}
        {facts.map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r="4"
            fill={i % 3 === 1 ? "#EA580C" : "var(--success)"}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1, 1, 1] }}
            transition={{ ...loop(5), delay: 0.3 + i * 0.35, times: [0, 0.1, 0.9, 1] }}
          />
        ))}
      </svg>
    </Frame>
  );
}

/* ───────── AI SEO ───────── */
function OpportunityScatter({ tint }: { tint: string }) {
  const t = T[useLang()].scatter;
  const dots = Array.from({ length: 34 }, (_, i) => {
    const x = 12 + ((i * 37) % 220);
    const y = 18 + ((i * 53) % 130);
    return { x, y, hot: x > 95 && x < 150 && y < 80 };
  });
  return (
    <Frame>
      <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
        {t.chips.map((c, i) => (
          <span key={c} className={cn("rounded border px-1.5 py-0.5", i === 0 ? "text-white" : "border-line text-subtle")} style={i === 0 ? { backgroundColor: tint, borderColor: tint } : undefined}>
            {c}
          </span>
        ))}
      </div>
      <svg viewBox="0 0 250 160" className="mt-2 h-44 w-full">
        <rect x="92" y="10" width="62" height="74" rx="6" fill="none" stroke={tint} strokeDasharray="3 3" />
        {dots.map((d, i) => (
          <motion.circle
            key={i}
            cx={d.x}
            cy={d.y}
            r={d.hot ? 3.5 : 2.5}
            fill={d.hot ? tint : "color-mix(in srgb, var(--ink) 25%, transparent)"}
            animate={d.hot ? { scale: [1, 1.5, 1] } : undefined}
            transition={d.hot ? loop(1.4, i * 0.1) : undefined}
          />
        ))}
        <text x="158" y="22" fontSize="8.5" className="fill-muted">
          {t.band}
        </text>
      </svg>
    </Frame>
  );
}

function ContentCalendar({ tint }: { tint: string }) {
  const t = T[useLang()].calendar;
  const days = Array.from({ length: 14 }, (_, i) => i + 1);
  const posts = new Map([
    [2, t.kinds.new],
    [4, t.kinds.refresh],
    [7, t.kinds.new],
    [9, t.kinds.onpage],
    [11, t.kinds.new],
    [13, t.kinds.refresh],
  ]);
  return (
    <Frame>
      <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">{t.cycle}</p>
      <div className="mt-2.5 grid grid-cols-7 gap-1.5">
        {days.map((d, i) => {
          const post = posts.get(d);
          return (
            <div key={d} className="h-14 rounded-md border border-line p-1">
              <span className="font-mono text-[9px] text-subtle">{d}</span>
              {post && (
                <motion.span
                  className="mt-1 block truncate rounded px-1 py-0.5 text-[8.5px] text-white"
                  style={{ backgroundColor: tint }}
                  animate={{ opacity: [0, 1, 1, 0] }}
                  transition={{ ...loop(6), delay: i * 0.18, times: [0, 0.1, 0.9, 1] }}
                >
                  {post}
                </motion.span>
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted">
        <Check className="size-3 text-success" /> {t.pending}
      </p>
    </Frame>
  );
}

const MAP: Record<ProductSlug, [(p: { tint: string }) => React.ReactElement, (p: { tint: string }) => React.ReactElement]> = {
  "ai-agents": [AgentVersions, AgentBuilder],
  "software-factory": [OrgTree, TaskThread],
  "ai-security": [RolePicker, ExplorationGraph],
  "ai-seo": [OpportunityScatter, ContentCalendar],
};

export function Spotlight({ slug, index, tint }: { slug: ProductSlug; index: 0 | 1; tint: string }) {
  const C = MAP[slug][index];
  return <C tint={tint} />;
}
