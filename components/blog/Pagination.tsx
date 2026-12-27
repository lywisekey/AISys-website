"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLang } from "@/components/I18nProvider";
import { cn } from "@/lib/utils";

const T = {
  en: { pagination: "Pagination", posts: "posts", prev: "Previous page", next: "Next page" },
  vi: { pagination: "Phân trang", posts: "bài", prev: "Trang trước", next: "Trang sau" },
};

/** Danh sách số trang rút gọn: 1 … 4 5 6 … 12 */
function pageList(page: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, total, page - 1, page, page + 1].filter((n) => n >= 1 && n <= total));
  const sorted = [...set].sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  sorted.forEach((n, i) => {
    if (i && n - sorted[i - 1] > 1) out.push("…");
    out.push(n);
  });
  return out;
}

const btn = "flex size-9 items-center justify-center rounded-md border transition-colors";

/** Thanh phân trang dùng chung: "1–15 / 120 bài" bên trái, nút số trang bên phải. */
export function Pagination({
  page,
  pageSize,
  total,
  onChange,
}: {
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}) {
  const t = T[useLang()];
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (totalPages <= 1) return null;
  return (
    <nav aria-label={t.pagination} className="mt-10 flex flex-wrap items-center justify-between gap-4">
      <p className="text-sm text-subtle">
        {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} / {total} {t.posts}
      </p>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onChange(page - 1)}
          disabled={page === 1}
          aria-label={t.prev}
          className={cn(btn, "border-line text-muted hover:text-fg disabled:opacity-40")}
        >
          <ChevronLeft className="size-4" />
        </button>
        {pageList(page, totalPages).map((n, i) =>
          n === "…" ? (
            <span key={`e${i}`} className="px-1.5 text-sm text-subtle">
              …
            </span>
          ) : (
            <button
              key={n}
              type="button"
              onClick={() => onChange(n)}
              aria-current={n === page ? "page" : undefined}
              className={cn(btn, "font-mono text-sm", n === page ? "border-fg bg-fg text-bg" : "border-line text-muted hover:text-fg")}
            >
              {n}
            </button>
          ),
        )}
        <button
          type="button"
          onClick={() => onChange(page + 1)}
          disabled={page === totalPages}
          aria-label={t.next}
          className={cn(btn, "border-line text-muted hover:text-fg disabled:opacity-40")}
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </nav>
  );
}
