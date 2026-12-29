"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Link2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type TocItem = { id: string; label: string };

/**
 * "On this page" bên phải bài viết: dính theo khi cuộn (sticky), mục đang đọc có vạch màu accent bên trái.
 * Mục đang đọc = tiêu đề cuối cùng còn nằm trong dải từ dưới thanh menu tới ~45% chiều cao màn hình.
 */
export function PostToc({
  items,
  title,
  copyLabel,
  copiedLabel,
  backLabel,
  backHref,
}: {
  items: TocItem[];
  title: string;
  copyLabel: string;
  copiedLabel: string;
  backLabel: string;
  backHref: string;
}) {
  const [active, setActive] = useState(items[0]?.id);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ids = items.map((i) => i.id);
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) seen.add(e.target.id);
          else seen.delete(e.target.id);
        }
        const current = ids.filter((id) => seen.has(id)).at(-1);
        if (current) setActive(current);
      },
      { rootMargin: "-90px 0px -55% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [items]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href.split("#")[0]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* trình duyệt chặn clipboard: bỏ qua */
    }
  }

  return (
    <div>
      <p className="mb-3.5 font-mono text-xs font-medium uppercase leading-none tracking-[0.08em] text-subtle">{title}</p>
      <nav aria-label={title} className="flex flex-col border-l border-line">
        {items.map((item) => {
          const on = item.id === active;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActive(item.id)}
              aria-current={on ? "location" : undefined}
              className={cn(
                "-ml-px border-l-2 py-[7px] pl-4 text-sm leading-[1.35] transition-colors duration-150",
                on ? "border-accent font-medium text-fg" : "border-transparent text-muted hover:text-fg",
              )}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      <div className="mt-6 flex flex-col items-start gap-4 border-t border-line pt-6 text-sm">
        <button type="button" onClick={copyLink} className="inline-flex items-center gap-2 text-muted transition-colors hover:text-fg">
          {copied ? <Check className="size-4 text-accent-soft" /> : <Link2 className="size-4" />}
          <span aria-live="polite">{copied ? copiedLabel : copyLabel}</span>
        </button>
        <Link href={backHref} className="group inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg">
          {backLabel}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
