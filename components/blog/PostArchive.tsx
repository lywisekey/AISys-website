"use client";

import { type ReactNode, useState } from "react";
import { useLang } from "@/components/I18nProvider";
import { products, type ProductSlug } from "@/lib/site";
import { cn } from "@/lib/utils";

const PAGE = 12;

const T = {
  en: { all: "All", filter: "Filter by topic", more: "Show more posts", empty: "No posts in this topic yet." },
  vi: { all: "Tất cả", filter: "Lọc theo chủ đề", more: "Xem thêm bài", empty: "Chủ đề này chưa có bài viết." },
};

type Filter = "all" | ProductSlug;

/**
 * Danh sách toàn bộ bài viết, lọc theo chủ đề và hiện thêm từng đợt 12 bài.
 * Mọi thẻ đều có sẵn trong HTML (chỉ ẩn bằng CSS), nên công cụ tìm kiếm vẫn thấy link tới mọi bài.
 */
export function PostArchive({ items }: { items: { slug: string; topic: ProductSlug; card: ReactNode }[] }) {
  const lang = useLang();
  const t = T[lang];
  const [filter, setFilter] = useState<Filter>("all");
  const [limit, setLimit] = useState(PAGE);

  const counts = new Map<Filter, number>([["all", items.length]]);
  for (const it of items) counts.set(it.topic, (counts.get(it.topic) ?? 0) + 1);
  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: t.all },
    ...products.filter((p) => counts.has(p.slug)).map((p) => ({ id: p.slug as Filter, label: p.name })),
  ];

  let shown = 0;
  const visible = items.map((it) => {
    const match = filter === "all" || it.topic === filter;
    if (match) shown++;
    return match && shown <= limit;
  });
  const total = counts.get(filter) ?? 0;

  return (
    <>
      <div role="tablist" aria-label={t.filter} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={filter === tab.id}
            onClick={() => {
              setFilter(tab.id);
              setLimit(PAGE);
            }}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-sm transition-colors",
              filter === tab.id ? "border-fg bg-fg text-bg" : "border-line text-muted hover:border-line-strong hover:text-fg",
            )}
          >
            {tab.label} <span className={cn("ml-1 font-mono text-xs", filter === tab.id ? "opacity-60" : "text-subtle")}>{counts.get(tab.id) ?? 0}</span>
          </button>
        ))}
      </div>

      {total === 0 ? (
        <p className="mt-10 text-sm text-muted">{t.empty}</p>
      ) : (
        <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((it, i) => (
            <li key={it.slug} className={visible[i] ? undefined : "hidden"}>
              {it.card}
            </li>
          ))}
        </ul>
      )}

      {total > limit && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setLimit((n) => n + PAGE)}
            className="rounded-full border border-line px-5 py-2 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            {t.more} <span className="ml-1 font-mono text-xs text-subtle">{total - limit}</span>
          </button>
        </div>
      )}
    </>
  );
}
