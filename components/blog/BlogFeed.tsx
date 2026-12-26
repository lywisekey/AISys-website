"use client";

import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import type { FeedItem } from "@/lib/feeds";
import { products, type ProductSlug } from "@/lib/site";
import { cn } from "@/lib/utils";
import { FeedCard, TopicChip } from "./FeedCard";

type Filter = "all" | ProductSlug;

/** Danh sách bài tổng hợp: lọc theo mảng, 3 bài mới nhất dạng thẻ, còn lại dạng danh sách. */
export function BlogFeed({ items }: { items: FeedItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const counts = useMemo(() => {
    const c = new Map<Filter, number>([["all", items.length]]);
    for (const it of items) c.set(it.topic, (c.get(it.topic) ?? 0) + 1);
    return c;
  }, [items]);
  const shown = filter === "all" ? items : items.filter((it) => it.topic === filter);
  const featured = shown.slice(0, 3);
  const rest = shown.slice(3);

  const tabs: { id: Filter; label: string }[] = [{ id: "all", label: "Tất cả" }, ...products.map((p) => ({ id: p.slug as Filter, label: p.name }))];

  return (
    <div>
      <div role="tablist" aria-label="Lọc theo mảng" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={filter === t.id}
            onClick={() => setFilter(t.id)}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-sm transition-colors",
              filter === t.id ? "border-fg bg-fg text-bg" : "border-line text-muted hover:border-line-strong hover:text-fg",
            )}
          >
            {t.label} <span className={cn("ml-1 font-mono text-xs", filter === t.id ? "opacity-60" : "text-subtle")}>{counts.get(t.id) ?? 0}</span>
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="mt-16 text-center text-sm text-muted">Chưa có bài mới trong mục này. Quay lại sau nhé.</p>
      ) : (
        <>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((it, i) => (
              <div key={it.id} className={cn("flex", i === 2 && "md:col-span-2 lg:col-span-1")}>
                <FeedCard item={it} />
              </div>
            ))}
          </div>

          {rest.length > 0 && (
            <ul className="mt-12 divide-y divide-line border-y border-line">
              {rest.map((it) => (
                <li key={it.id}>
                  <a
                    href={it.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid gap-2 py-4 sm:grid-cols-[92px_1fr_auto] sm:items-center sm:gap-6"
                  >
                    <time dateTime={it.date} className="font-mono text-xs text-subtle">
                      {it.dateLabel}
                    </time>
                    <span className="min-w-0">
                      <span className="block font-medium text-fg group-hover:underline group-hover:underline-offset-4">{it.title}</span>
                      <span className="mt-1 block text-xs text-subtle">{it.source}</span>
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
        </>
      )}
    </div>
  );
}
