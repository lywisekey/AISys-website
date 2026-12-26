"use client";

import { motion } from "framer-motion";
import { Ban, Check, FileCheck2, LoaderCircle, ShieldAlert, Target } from "lucide-react";
import { useLang } from "@/components/I18nProvider";
import { cn } from "@/lib/utils";
import { Panel, SceneFrame, type SceneStep, Stagger, Swap } from "./SceneFrame";

const T = {
  en: {
    steps: [
      { label: "Set the target & scope", ms: 2600 },
      { label: "AI plans the test", ms: 3000 },
      { label: "Tool Guard blocks out-of-scope commands", ms: 3000 },
      { label: "An engineer approves risky commands", ms: 3400 },
      { label: "Verify findings, keep the evidence", ms: 3600 },
    ] as SceneStep[],
    intents: ["Reconnaissance", "Authentication & sessions", "User A / B authorization", "File upload", "Headers & config"],
    scopeTags: ["This domain only", "Staging", "5 req/s", "2 test accounts"],
    directions: "Test directions",
    scopeLabel: "Authorized scope",
    scopeRules: [
      "Signed letter of authorization",
      "No DoS, no large-scale brute force",
      "Never delete or change real data",
      "Every finding needs evidence & repro steps",
    ],
    planner: "Created 5 test directions by priority, running 3 workers in parallel.",
    blocked: "Blocked: scan outside the authorized scope",
    blockedNote: "Forbidden commands never reach approval. The reason is written to the audit log.",
    reviewLabel: "Human review · pending",
    reviewMeta: "Direction: User A / B authorization · 5 req/s",
    reject: "Reject",
    edit: "Edit arguments",
    allow: "Allow once",
    approvedBy: "Approved by an AISys engineer",
    findingLabel: "Finding · verified",
    finding: "User A can read user B's orders (IDOR)",
    evidence: ["2 raw receipts from tool runs", "3 reproduction steps", "Fix: check ownership on the server"],
  },
  vi: {
    steps: [
      { label: "Xác định mục tiêu & phạm vi", ms: 2600 },
      { label: "AI lập kế hoạch kiểm thử", ms: 3000 },
      { label: "Tool Guard chặn lệnh ngoài phạm vi", ms: 3000 },
      { label: "Kỹ sư duyệt lệnh rủi ro", ms: 3400 },
      { label: "Xác minh lỗ hổng, lưu bằng chứng", ms: 3600 },
    ] as SceneStep[],
    intents: ["Thu thập thông tin", "Xác thực & phiên", "Phân quyền user A / B", "Upload file", "Header & cấu hình"],
    scopeTags: ["Chỉ domain này", "Staging", "5 req/s", "2 tài khoản test"],
    directions: "Hướng kiểm thử",
    scopeLabel: "Phạm vi được uỷ quyền",
    scopeRules: [
      "Văn bản cho phép kiểm thử đã ký",
      "Không DoS, không brute force diện rộng",
      "Không xoá hay sửa dữ liệu thật",
      "Mỗi lỗ hổng phải có bằng chứng & bước tái hiện",
    ],
    planner: "Tạo 5 hướng kiểm thử theo mức ưu tiên, chạy 3 luồng song song.",
    blocked: "Đã chặn: quét ngoài phạm vi được uỷ quyền",
    blockedNote: "Lệnh bị cấm không bao giờ tới bước duyệt. Lý do được ghi vào audit log.",
    reviewLabel: "Human review · chờ duyệt",
    reviewMeta: "Hướng: Phân quyền user A / B · tốc độ 5 req/s",
    reject: "Từ chối",
    edit: "Sửa tham số",
    allow: "Cho chạy 1 lần",
    approvedBy: "Kỹ sư AISys đã duyệt",
    findingLabel: "Lỗ hổng · đã xác minh",
    finding: "User A đọc được đơn hàng của user B (IDOR)",
    evidence: ["2 bằng chứng gốc từ lần chạy công cụ", "3 bước tái hiện", "Khuyến nghị: kiểm tra quyền sở hữu ở server"],
  },
};

/** số intent đã xong ở mỗi bước, và intent đang chạy */
const PROGRESS: [number, number][] = [
  [0, -1],
  [0, 0],
  [1, 1],
  [2, 2],
  [3, 3],
];

const SEVERITY = [
  { k: "Critical", c: "#DC2626", n: 0 },
  { k: "High", c: "#EA580C", n: 1 },
  { k: "Medium", c: "#D97706", n: 2 },
  { k: "Low", c: "#2563EB", n: 4 },
];

function Cmd({ children }: { children: string }) {
  return <code className="block overflow-x-auto whitespace-nowrap rounded-md bg-ink/[0.05] px-3 py-2 font-mono text-[12px] text-fg">$ {children}</code>;
}

export function SecurityScene({ tint }: { tint: string }) {
  const t = T[useLang()];
  return (
    <SceneFrame title="hydra · deep assessment" steps={t.steps} tint={tint}>
      {(phase) => {
        const [doneN, activeI] = PROGRESS[phase];
        return (
          <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
            {/* scope + intent queue */}
            <div className="space-y-3">
              <div className="rounded-xl border border-line bg-bg/60 p-4">
                <p className="flex items-center gap-2 text-sm font-medium text-fg">
                  <Target className="size-4" style={{ color: tint }} /> app.example.com
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px] text-subtle">
                  {t.scopeTags.map((x) => (
                    <span key={x} className="rounded border border-line px-1.5 py-0.5">
                      {x}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-line bg-bg/60 p-4">
                <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-subtle">{t.directions}</p>
                <ul className="space-y-1.5">
                  {t.intents.map((x, i) => {
                    const shown = phase >= 1;
                    const st = i < doneN ? "done" : i === activeI ? "active" : "pending";
                    return (
                      <motion.li
                        key={x}
                        initial={false}
                        animate={{ opacity: shown ? (st === "pending" ? 0.45 : 1) : 0.15, x: 0 }}
                        transition={{ delay: shown && phase === 1 ? i * 0.15 : 0 }}
                        className="flex items-center gap-2 text-sm"
                      >
                        <span className="flex size-4 items-center justify-center">
                          {st === "done" ? (
                            <Check className="size-3.5 text-success" />
                          ) : st === "active" ? (
                            <LoaderCircle className="size-3.5 animate-spin" style={{ color: tint }} />
                          ) : (
                            <span className="size-1.5 rounded-full bg-ink/25" />
                          )}
                        </span>
                        <span className={cn("truncate", st === "done" ? "text-muted" : "text-fg")}>{x}</span>
                        <span className="ml-auto font-mono text-[10px] text-subtle">P{i < 3 ? 1 : 2}</span>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* detail */}
            <div className="flex min-h-[340px] flex-col gap-3 sm:min-h-[300px]">
              <Swap k={phase} className="flex-1">
                {phase === 0 && (
                  <Panel label={t.scopeLabel}>
                    <Stagger className="space-y-2 text-sm text-muted">
                      {t.scopeRules.map((x) => (
                        <span key={x} className="flex gap-2">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-success" /> {x}
                        </span>
                      ))}
                    </Stagger>
                  </Panel>
                )}
                {phase === 1 && (
                  <Panel label="Planner">
                    <p className="text-sm text-fg">{t.planner}</p>
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {[0, 1, 2].map((w) => (
                        <div key={w} className="rounded-lg border border-line p-2.5">
                          <p className="font-mono text-[10px] text-subtle">worker {w + 1}</p>
                          <motion.span
                            className="mt-2 block h-1 rounded-full"
                            style={{ backgroundColor: tint }}
                            initial={{ width: "0%" }}
                            animate={{ width: ["0%", "100%"] }}
                            transition={{ duration: 1.4, delay: w * 0.3, repeat: Infinity, repeatDelay: 0.2 }}
                          />
                        </div>
                      ))}
                    </div>
                  </Panel>
                )}
                {phase === 2 && (
                  <Panel label="Tool Guard">
                    <Cmd>masscan 0.0.0.0/0 -p1-65535</Cmd>
                    <motion.p
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 }}
                      className="mt-3 flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm font-medium text-red-500"
                    >
                      <Ban className="size-4" /> {t.blocked}
                    </motion.p>
                    <p className="mt-3 text-xs text-subtle">{t.blockedNote}</p>
                  </Panel>
                )}
                {phase === 3 && (
                  <Panel label={t.reviewLabel}>
                    <Cmd>sqlmap -u &quot;https://app.example.com/api/orders?id=1&quot; --level 2</Cmd>
                    <p className="mt-2 text-xs text-subtle">{t.reviewMeta}</p>
                    <div className="mt-4 flex flex-wrap gap-2 text-sm">
                      <span className="rounded-md border border-line px-3 py-1.5 text-muted">{t.reject}</span>
                      <span className="rounded-md border border-line px-3 py-1.5 text-muted">{t.edit}</span>
                      <motion.span
                        className="rounded-md px-3 py-1.5 font-medium text-white"
                        style={{ backgroundColor: tint }}
                        animate={{ scale: [1, 1, 0.94, 1] }}
                        transition={{ times: [0, 0.7, 0.8, 1], duration: 2.4 }}
                      >
                        {t.allow}
                      </motion.span>
                    </div>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2.1 }}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-success"
                    >
                      <Check className="size-3" /> {t.approvedBy}
                    </motion.p>
                  </Panel>
                )}
                {phase === 4 && (
                  <Panel label={t.findingLabel}>
                    <div className="flex items-start gap-3">
                      <ShieldAlert className="mt-0.5 size-5 shrink-0 text-orange-500" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-fg">{t.finding}</p>
                        <p className="mt-1 font-mono text-[11px] text-subtle">GET /api/orders/{"{id}"} · CWE-639</p>
                      </div>
                      <span className="ml-auto shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white" style={{ backgroundColor: "#EA580C" }}>
                        HIGH
                      </span>
                    </div>
                    <Stagger gap={0.3} className="mt-4 space-y-1.5 text-sm text-muted">
                      {t.evidence.map((x) => (
                        <span key={x} className="flex items-center gap-2">
                          <FileCheck2 className="size-3.5 text-success" /> {x}
                        </span>
                      ))}
                    </Stagger>
                  </Panel>
                )}
              </Swap>

              {/* severity */}
              <div className="grid grid-cols-4 gap-2">
                {SEVERITY.map((s) => (
                  <div key={s.k} className="rounded-lg border border-line bg-bg/60 px-2.5 py-2">
                    <p className="flex items-center gap-1.5 text-[10px] text-subtle">
                      <span className="size-1.5 rounded-full" style={{ backgroundColor: s.c }} />
                      {s.k}
                    </p>
                    <p className="mt-0.5 text-base font-semibold tabular-nums text-fg">{phase === 4 ? s.n : phase >= 2 ? Math.floor(s.n / 2) : 0}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }}
    </SceneFrame>
  );
}
