"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { FeedItem } from "@/lib/feeds";
import { useLang } from "@/components/I18nProvider";
import { getProduct } from "@/lib/site";
import { formatFeedDate } from "./date";
import { TopicVisual } from "./TopicVisual";

export function TopicChip({ topic }: { topic: FeedItem["topic"] }) {
  const p = getProduct(topic);
  if (!p) return null;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2 py-0.5 text-[11px] text-muted">
      <span className="size-1.5 rounded-full" style={{ backgroundColor: p.tint }} />
      {p.name}
    </span>
  );
}

/** Thẻ bài viết lớn (có minh hoạ), mở bài gốc ở tab mới. */
export function FeedCard({ item, variant = 0 }: { item: FeedItem; variant?: number }) {
  const lang = useLang();
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-line-strong"
    >
      <div className="relative h-36 overflow-hidden border-b border-line">
        <TopicVisual topic={item.topic} variant={variant} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <TopicChip topic={item.topic} />
          <span className="text-subtle">{item.source}</span>
        </div>
        <h3 className="mt-4 line-clamp-3 text-balance text-lg font-semibold leading-snug tracking-[-0.015em] text-fg">
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
            {item.title}
          </a>
        </h3>
        {item.excerpt && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{item.excerpt}</p>}
        <div className="mt-auto flex items-center justify-between pt-6 text-xs text-subtle">
          <time dateTime={item.date}>{formatFeedDate(item.date, lang)}</time>
          <span className="flex items-center gap-1 text-muted transition-colors group-hover:text-fg">
            {lang === "vi" ? "Đọc bài gốc" : "Read original"} <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
