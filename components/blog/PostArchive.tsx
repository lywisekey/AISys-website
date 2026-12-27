"use client";

import { Search, X } from "lucide-react";
import { type ReactNode, useRef, useState } from "react";
import { useLang } from "@/components/I18nProvider";
import { products, type ProductSlug } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Pagination } from "./Pagination";

const PAGE_SIZE = 12;

const T = {
  en: {
    all: "All",
    filter: "Filter by topic",
    search: "Search posts",
    searchPh: "Search by title, topic or source…",
    clear: "Clear search",
    empty: "No posts match your search.",
    found: (n: number) => `${n} ${n === 1 ? "post" : "posts"} found`,
  },
  vi: {
    all: "Tất cả",
    filter: "Lọc theo chủ đề",
    search: "Tìm bài viết",
    searchPh: "Tìm theo tiêu đề, chủ đề hoặc nguồn…",
    clear: "Xoá tìm kiếm",
    empty: "Không có bài nào khớp với từ khoá.",
    found: (n: number) => `Tìm thấy ${n} bài`,
  },
};

type Filter = "all" | ProductSlug;
export type ArchiveItem = { slug: string; topic: ProductSlug; text: string; card: ReactNode };

/** Bỏ dấu tiếng Việt và viết thường, để gõ "bao mat" vẫn tìm ra "bảo mật". */
const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();

/**
 * Toàn bộ bài viết của AISys: tìm kiếm, lọc theo chủ đề, phân trang 12 bài.
 * Mọi thẻ đều có sẵn trong HTML (thẻ ngoài trang hiện tại chỉ ẩn bằng CSS), nên công cụ tìm kiếm vẫn thấy link tới mọi bài.
 */
export function PostArchive({ items }: { items: ArchiveItem[] }) {
  const lang = useLang();
  const t = T[lang];
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);

  const terms = fold(query).split(/\s+/).filter(Boolean);
  const matchesQuery = (it: ArchiveItem) => {
    const hay = fold(it.text);
    return terms.every((w) => hay.includes(w));
  };
  const searched = items.filter(matchesQuery);

  const counts = new Map<Filter, number>([["all", searched.length]]);
  for (const it of searched) counts.set(it.topic, (counts.get(it.topic) ?? 0) + 1);
  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: t.all },
    ...products.filter((p) => items.some((it) => it.topic === p.slug)).map((p) => ({ id: p.slug as Filter, label: p.name })),
  ];

  const shown = searched.filter((it) => filter === "all" || it.topic === filter);
  const totalPages = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const onPage = new Set(shown.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE).map((it) => it.slug));

  const go = (n: number) => {
    setPage(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={topRef} className="scroll-mt-24">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label={t.filter} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => {
                setFilter(tab.id);
                setPage(1);
              }}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                filter === tab.id ? "border-fg bg-fg text-bg" : "border-line text-muted hover:border-line-strong hover:text-fg",
              )}
            >
              {tab.label}{" "}
              <span className={cn("ml-1 font-mono text-xs", filter === tab.id ? "opacity-60" : "text-subtle")}>{counts.get(tab.id) ?? 0}</span>
            </button>
          ))}
        </div>

        <label className="relative block w-full lg:w-80">
          <span className="sr-only">{t.search}</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder={t.searchPh}
            maxLength={100}
            className="h-10 w-full rounded-full border border-line bg-bg/60 pl-9 pr-9 text-sm text-fg placeholder:text-subtle focus:border-accent/60 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setPage(1);
              }}
              aria-label={t.clear}
              className="absolute right-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-subtle hover:text-fg"
            >
              <X className="size-3.5" />
            </button>
          )}
        </label>
      </div>

      <p className="mt-6 min-h-5 text-sm text-subtle" aria-live="polite">
        {terms.length > 0 && shown.length > 0 ? t.found(shown.length) : ""}
      </p>

      {shown.length === 0 && <p className="mt-6 text-sm text-muted">{t.empty}</p>}

      <ul className={cn("mt-2 grid gap-5 md:grid-cols-2 xl:grid-cols-3", shown.length === 0 && "hidden")}>
        {items.map((it) => (
          <li key={it.slug} className={onPage.has(it.slug) ? undefined : "hidden"}>
            {it.card}
          </li>
        ))}
      </ul>

      <Pagination page={current} pageSize={PAGE_SIZE} total={shown.length} onChange={go} />
    </div>
  );
}
