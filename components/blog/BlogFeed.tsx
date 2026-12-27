"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import type { FeedItem } from "@/lib/feeds";
import { useLang } from "@/components/I18nProvider";
import { products, type ProductSlug } from "@/lib/site";
import { cn } from "@/lib/utils";
import { formatFeedDate } from "./date";
import { FeedCard, TopicChip } from "./FeedCard";
import { variantsByTopic } from "./TopicVisual";

type Filter = "all" | ProductSlug;

const PAGE_SIZE = 15;

/** Danh sách số trang rút gọn: 1 … 4 5 6 … 12 */
function pageList(page: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set(
    [1, total, page - 1, page, page + 1].filter((n) => n >= 1 && n <= total),
  );
  const sorted = [...set].sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  sorted.forEach((n, i) => {
    if (i && n - sorted[i - 1] > 1) out.push("…");
    out.push(n);
  });
  return out;
}

/** Danh sách bài tổng hợp: lọc theo mảng, phân trang 15 bài; trang 1 có 3 bài mới nhất dạng thẻ. */
const T = {
  en: {
    all: "All",
    filter: "Filter by area",
    empty: "No new posts in this section yet. Check back soon.",
    pagination: "Pagination",
    posts: "posts",
    prev: "Previous page",
    next: "Next page",
  },
  vi: {
    all: "Tất cả",
    filter: "Lọc theo mảng",
    empty: "Chưa có bài mới trong mục này. Quay lại sau nhé.",
    pagination: "Phân trang",
    posts: "bài",
    prev: "Trang trước",
    next: "Trang sau",
  },
};

export function BlogFeed({ items }: { items: FeedItem[] }) {
  const lang = useLang();
  const t = T[lang];
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);
  const counts = useMemo(() => {
    const c = new Map<Filter, number>([["all", items.length]]);
    for (const it of items) c.set(it.topic, (c.get(it.topic) ?? 0) + 1);
    return c;
  }, [items]);
  const shown =
    filter === "all" ? items : items.filter((it) => it.topic === filter);
  const totalPages = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const pageItems = shown.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const featured = current === 1 ? pageItems.slice(0, 3) : [];
  const rest = current === 1 ? pageItems.slice(3) : pageItems;

  const go = (n: number) => {
    setPage(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: t.all },
    ...products.map((p) => ({ id: p.slug as Filter, label: p.name })),
  ];

  return (
    <div ref={topRef} className="scroll-mt-24">
      <div
        role="tablist"
        aria-label={t.filter}
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={filter === t.id}
            onClick={() => {
              setFilter(t.id);
              setPage(1);
            }}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-sm transition-colors",
              filter === t.id
                ? "border-fg bg-fg text-bg"
                : "border-line text-muted hover:border-line-strong hover:text-fg",
            )}
          >
            {t.label}{" "}
            <span
              className={cn(
                "ml-1 font-mono text-xs",
                filter === t.id ? "opacity-60" : "text-subtle",
              )}
            >
              {counts.get(t.id) ?? 0}
            </span>
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="mt-16 text-center text-sm text-muted">
          {t.empty}
        </p>
      ) : (
        <>
          {featured.length > 0 && (
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((it, i, all) => (
                <div
                  key={it.id}
                  className={cn(
                    "flex",
                    i === 2 && "md:col-span-2 lg:col-span-1",
                  )}
                >
                  <FeedCard item={it} variant={variantsByTopic(all)[i]} />
                </div>
              ))}
            </div>
          )}

          {rest.length > 0 && (
            <ul
              className={cn(
                featured.length ? "mt-12" : "mt-10",
                "divide-y divide-line border-y border-line",
              )}
            >
              {rest.map((it) => (
                <li key={it.id}>
                  <a
                    href={it.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid gap-2 py-4 sm:grid-cols-[92px_1fr_auto] sm:items-center sm:gap-6"
                  >
                    <time
                      dateTime={it.date}
                      className="font-mono text-xs text-subtle"
                    >
                      {formatFeedDate(it.date, lang)}
                    </time>
                    <span className="min-w-0">
                      <span className="block font-medium text-fg group-hover:underline group-hover:underline-offset-4">
                        {it.title}
                      </span>
                      <span className="mt-1 block text-xs text-subtle">
                        {it.source}
                      </span>
                    </span>
                    <span className="flex items-center gap-3">
                      <TopicChip topic={it.topic} />
                      <ArrowUpRight className="size-4 shrink-0 text-subtle transition-colors group-hover:text-fg" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}

          {totalPages > 1 && (
            <nav
              aria-label={t.pagination}
              className="mt-10 flex flex-wrap items-center justify-between gap-4"
            >
              <p className="text-sm text-subtle">
                {(current - 1) * PAGE_SIZE + 1}–
                {Math.min(current * PAGE_SIZE, shown.length)} / {shown.length}{" "}
                {t.posts}
              </p>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => go(current - 1)}
                  disabled={current === 1}
                  aria-label={t.prev}
                  className="flex size-9 items-center justify-center rounded-md border border-line text-muted transition-colors hover:text-fg disabled:opacity-40"
                >
                  <ChevronLeft className="size-4" />
                </button>
                {pageList(current, totalPages).map((n, i) =>
                  n === "…" ? (
                    <span key={`e${i}`} className="px-1.5 text-sm text-subtle">
                      …
                    </span>
                  ) : (
                    <button
                      key={n}
                      type="button"
                      onClick={() => go(n)}
                      aria-current={n === current ? "page" : undefined}
                      className={cn(
                        "flex size-9 items-center justify-center rounded-md border font-mono text-sm transition-colors",
                        n === current
                          ? "border-fg bg-fg text-bg"
                          : "border-line text-muted hover:text-fg",
                      )}
                    >
                      {n}
                    </button>
                  ),
                )}
                <button
                  type="button"
                  onClick={() => go(current + 1)}
                  disabled={current === totalPages}
                  aria-label={t.next}
                  className="flex size-9 items-center justify-center rounded-md border border-line text-muted transition-colors hover:text-fg disabled:opacity-40"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
