"use client";

import { ArrowUpRight } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import type { FeedItem } from "@/lib/feeds";
import { useLang } from "@/components/I18nProvider";
import { products, type ProductSlug } from "@/lib/site";
import { cn } from "@/lib/utils";
import { formatFeedDate } from "./date";
import { TopicChip } from "./FeedCard";
import { Pagination } from "./Pagination";

type Filter = "all" | ProductSlug;

const PAGE_SIZE = 15;

/** Danh sách bài tổng hợp (dạng danh sách, không ảnh): lọc theo mảng, phân trang 15 bài. */
const T = {
  en: {
    all: "All",
    filter: "Filter by area",
    empty: "No new posts in this section yet. Check back soon.",
  },
  vi: {
    all: "Tất cả",
    filter: "Lọc theo mảng",
    empty: "Chưa có bài mới trong mục này. Quay lại sau nhé.",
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
          {pageItems.length > 0 && (
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {pageItems.map((it) => (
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

          <Pagination page={current} pageSize={PAGE_SIZE} total={shown.length} onChange={go} />
        </>
      )}
    </div>
  );
}
