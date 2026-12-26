"use client";

import { motion } from "framer-motion";
import { Bot, Check, FileSpreadsheet, FileText, LoaderCircle, Mail, MessageSquare, UserCheck, X } from "lucide-react";
import { Fragment } from "react";
import { useLang } from "@/components/I18nProvider";
import { cn } from "@/lib/utils";
import { Connector, Panel, SceneFrame, type SceneStep, Stagger, stateOf, Swap } from "./SceneFrame";

const ICONS = [Mail, Bot, UserCheck, FileSpreadsheet];

const T = {
  en: {
    title: "nexa · workflow: process incoming invoices",
    steps: [
      { label: "New invoice email arrives", ms: 2400 },
      { label: "Agent reads & matches the document", ms: 3600 },
      { label: "Waiting for accounting approval in Inbox", ms: 3200 },
      { label: "Write to Google Sheets, notify Teams", ms: 2800 },
      { label: "Done, run & cost logged", ms: 2600 },
    ] as SceneStep[],
    nodes: [
      { label: "Trigger", sub: "New email" },
      { label: "Agent", sub: "Document Agent" },
      { label: "Approve", sub: "Inbox" },
      { label: "Action", sub: "Sheets · Teams" },
    ],
    mailbox: "Mailbox · accounts@company.com",
    from: "From:",
    fromAddr: "billing@acmesupplies.com",
    subject: "Subject:",
    subjectText: "December invoice · INV-2291",
    trigger: "↳ Trigger: email with an invoice attached",
    extract: "Document Agent · extraction",
    fields: [
      ["Supplier", "Acme Supplies Ltd."],
      ["Invoice no.", "INV-2291"],
      ["Total", "$1,940.00"],
      ["Match PO-0815", "Quantities & prices match"],
    ],
    source: "Source: Payment policy.pdf · p. 3",
    inbox: "Inbox · needs approval",
    approveTitle: "Add 1 row to “Expenses 2026”",
    approveMeta: "Acme Supplies · INV-2291 · $1,940.00 · due 01/05",
    reject: "Reject",
    approve: "Approve",
    approved: "Approved by accounting",
    sheet: "Google Sheets · Expenses 2026",
    row1: ["Globex · INV-2287", "495.00"],
    row2: ["Acme Supplies · INV-2291", "1,940.00"],
    teams: "Microsoft Teams · #accounting",
    teamsMsg: "Logged invoice INV-2291 ($1,940), payment due 01/05.",
    activity: "Activity · run completed",
    stats: [
      ["Steps", "6"],
      ["Time", "14s"],
      ["Cost", "$0.04"],
    ],
    checks: ["Approver & approval time recorded", "Every tool call can be replayed", "Within the agent's monthly budget"],
  },
  vi: {
    title: "nexa · workflow: xử lý hoá đơn đầu vào",
    steps: [
      { label: "Email hoá đơn mới tới", ms: 2400 },
      { label: "Agent đọc & đối chiếu chứng từ", ms: 3600 },
      { label: "Chờ kế toán duyệt trong Inbox", ms: 3200 },
      { label: "Ghi Google Sheets, báo Teams", ms: 2800 },
      { label: "Hoàn tất, ghi log & chi phí", ms: 2600 },
    ] as SceneStep[],
    nodes: [
      { label: "Trigger", sub: "Email mới" },
      { label: "Agent", sub: "Document Agent" },
      { label: "Duyệt", sub: "Inbox" },
      { label: "Hành động", sub: "Sheets · Teams" },
    ],
    mailbox: "Hộp thư · ketoan@congty.vn",
    from: "Từ:",
    fromAddr: "billing@minhphat.vn",
    subject: "Tiêu đề:",
    subjectText: "Hoá đơn tháng 12 · INV-2291",
    trigger: "↳ Trigger: email có đính kèm hoá đơn",
    extract: "Document Agent · trích xuất",
    fields: [
      ["Nhà cung cấp", "Công ty TNHH Minh Phát"],
      ["Số hoá đơn", "INV-2291"],
      ["Tổng tiền", "48.600.000 ₫"],
      ["Đối chiếu PO-0815", "Khớp số lượng & đơn giá"],
    ],
    source: "Nguồn: Quy trình thanh toán.pdf · tr. 3",
    inbox: "Inbox · cần duyệt",
    approveTitle: "Ghi 1 dòng vào “Sổ chi phí 2026”",
    approveMeta: "Minh Phát · INV-2291 · 48.600.000 ₫ · hạn 05/01",
    reject: "Từ chối",
    approve: "Duyệt",
    approved: "Kế toán đã duyệt",
    sheet: "Google Sheets · Sổ chi phí 2026",
    row1: ["Đông Á · INV-2287", "12.400.000"],
    row2: ["Minh Phát · INV-2291", "48.600.000"],
    teams: "Microsoft Teams · #ke-toan",
    teamsMsg: "Đã ghi hoá đơn INV-2291 (48,6 tr ₫), hạn thanh toán 05/01.",
    activity: "Activity · run hoàn tất",
    stats: [
      ["Bước", "6"],
      ["Thời gian", "14s"],
      ["Chi phí", "$0.04"],
    ],
    checks: ["Người duyệt & thời điểm duyệt được lưu", "Có thể xem lại từng lần gọi công cụ", "Nằm trong ngân sách tháng của agent"],
  },
};

export function AgentsScene({ tint }: { tint: string }) {
  const t = T[useLang()];
  const NODES = t.nodes.map((n, i) => ({ ...n, icon: ICONS[i] }));
  return (
    <SceneFrame title={t.title} steps={t.steps} tint={tint}>
      {(phase) => (
        <div className="grid gap-5 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          {/* flow */}
          <div className="flex flex-col">
            {NODES.map((n, i) => {
              const st = phase >= 4 ? "done" : stateOf(i, phase);
              return (
                <Fragment key={n.label}>
                  {i > 0 && <Connector vertical state={phase >= 4 ? "done" : stateOf(i - 1, phase - 1)} tint={tint} />}
                  <div
                    className={cn(
                      "flex items-center gap-3 rounded-xl border bg-bg/60 px-3.5 py-3 transition-colors duration-300",
                      st === "active" ? "border-transparent" : "border-line",
                    )}
                    style={st === "active" ? { boxShadow: `0 0 0 1.5px ${tint}` } : undefined}
                  >
                    <span
                      className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-line transition-colors duration-300"
                      style={st !== "pending" ? { backgroundColor: tint, borderColor: tint, color: "#fff" } : undefined}
                    >
                      <n.icon className={cn("size-4", st === "pending" && "text-subtle")} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">{n.label}</p>
                      <p className="truncate text-sm font-medium text-fg">{n.sub}</p>
                    </div>
                    <span className="ml-auto">
                      {st === "done" ? (
                        <Check className="size-4 text-success" />
                      ) : st === "active" ? (
                        <LoaderCircle className="size-4 animate-spin" style={{ color: tint }} />
                      ) : (
                        <span className="block size-1.5 rounded-full bg-ink/20" />
                      )}
                    </span>
                  </div>
                </Fragment>
              );
            })}
          </div>

          {/* detail */}
          <div className="min-h-[290px] lg:min-h-[264px]">
            <Swap k={phase}>
              {phase === 0 && (
                <Panel label={t.mailbox}>
                  <div className="space-y-2 text-sm">
                    <p className="text-fg">
                      <span className="text-subtle">{t.from}</span> {t.fromAddr}
                    </p>
                    <p className="text-fg">
                      <span className="text-subtle">{t.subject}</span> {t.subjectText}
                    </p>
                    <div className="mt-3 flex items-center gap-2 rounded-lg border border-line px-3 py-2">
                      <FileText className="size-4 text-subtle" />
                      <span className="text-sm text-fg">INV-2291.pdf</span>
                      <span className="ml-auto font-mono text-[11px] text-subtle">214 KB</span>
                    </div>
                    <p className="pt-2 font-mono text-[11px]" style={{ color: tint }}>
                      {t.trigger}
                    </p>
                  </div>
                </Panel>
              )}
              {phase === 1 && (
                <Panel label={t.extract}>
                  <Stagger gap={0.5} className="space-y-2">
                    {t.fields.map(([k, v], i) => (
                      <div key={k} className="flex items-center justify-between gap-3 border-b border-line pb-2 text-sm last:border-0">
                        <span className="text-subtle">{k}</span>
                        <span className={cn("text-right font-medium", i === 3 ? "text-success" : "text-fg")}>
                          {i === 3 && <Check className="mr-1 inline size-3.5" />}
                          {v}
                        </span>
                      </div>
                    ))}
                  </Stagger>
                  <p className="mt-3 font-mono text-[11px] text-subtle">{t.source}</p>
                </Panel>
              )}
              {phase === 2 && (
                <Panel label={t.inbox}>
                  <p className="text-sm font-medium text-fg">{t.approveTitle}</p>
                  <p className="mt-1 text-sm text-muted">{t.approveMeta}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md border border-line px-3 py-1.5 text-sm text-muted">
                      <X className="size-3.5" /> {t.reject}
                    </span>
                    <span className="relative inline-flex">
                      <motion.span
                        className="inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium text-white"
                        style={{ backgroundColor: tint }}
                        animate={{ scale: [1, 1, 0.94, 1] }}
                        transition={{ times: [0, 0.7, 0.8, 1], duration: 2.2 }}
                      >
                        <Check className="size-3.5" /> {t.approve}
                      </motion.span>
                    </span>
                  </div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.9 }}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-2.5 py-1 text-xs font-medium text-success"
                  >
                    <Check className="size-3" /> {t.approved}
                  </motion.p>
                </Panel>
              )}
              {phase === 3 && (
                <div className="space-y-3">
                  <Panel label={t.sheet}>
                    <div className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5 font-mono text-[11px]">
                      <span className="text-subtle">{t.row1[0]}</span>
                      <span className="text-subtle">{t.row1[1]}</span>
                      <motion.span initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="text-fg">
                        {t.row2[0]}
                      </motion.span>
                      <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-fg">
                        {t.row2[1]}
                      </motion.span>
                    </div>
                  </Panel>
                  <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}>
                    <Panel label={t.teams}>
                      <p className="flex gap-2 text-sm text-fg">
                        <MessageSquare className="mt-0.5 size-4 shrink-0" style={{ color: tint }} />
                        {t.teamsMsg}
                      </p>
                    </Panel>
                  </motion.div>
                </div>
              )}
              {phase === 4 && (
                <Panel label={t.activity}>
                  <div className="grid grid-cols-3 gap-3">
                    {t.stats.map(([k, v]) => (
                      <div key={k} className="rounded-lg border border-line p-3">
                        <p className="text-[11px] text-subtle">{k}</p>
                        <p className="mt-1 text-lg font-semibold tracking-tight text-fg">{v}</p>
                      </div>
                    ))}
                  </div>
                  <Stagger gap={0.3} className="mt-4 space-y-1.5 text-sm text-muted">
                    {t.checks.map((c) => (
                      <span key={c} className="flex items-center gap-2">
                        <Check className="size-3.5 text-success" /> {c}
                      </span>
                    ))}
                  </Stagger>
                </Panel>
              )}
            </Swap>
          </div>
        </div>
      )}
    </SceneFrame>
  );
}
