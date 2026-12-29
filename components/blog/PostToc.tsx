"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Link2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type TocItem = { id: string; label: string };

/**
 * Mục đang đọc = tiêu đề cuối cùng còn nằm trong dải từ `top` px (dưới phần dính ở đầu trang) tới ~45% chiều cao màn hình.
 * Khi không tiêu đề nào nằm trong dải (đang giữa một mục dài) thì giữ mục cũ.
 */
function useActiveHeading(items: TocItem[], top: number) {
  const [active, setActive] = useState(items[0]?.id);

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
      { rootMargin: `-${top}px 0px -55% 0px` },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [items, top]);

  return [active, setActive] as const;
}

/** Danh sách mục: viền trái mảnh, mục đang đọc có vạch accent 2px. */
function TocList({
  items,
  active,
  label,
  onPick,
}: {
  items: TocItem[];
  active: string | undefined;
  label: string;
  onPick: (id: string) => void;
}) {
  return (
    <nav aria-label={label} className="flex flex-col border-l border-line">
      {items.map((item) => {
        const on = item.id === active;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => onPick(item.id)}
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
  );
}

const eyebrow = "font-mono text-xs font-medium uppercase leading-none tracking-[0.08em] text-subtle";

/** Desktop (lg+): cột phải, đặt trong <aside className="sticky ..."> ở page. */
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
  const [active, setActive] = useActiveHeading(items, 90);
  const [copied, setCopied] = useState(false);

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
      <p className={`mb-3.5 ${eyebrow}`}>{title}</p>
      <TocList items={items} active={active} label={title} onPick={setActive} />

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

/**
 * Mobile (< lg): thanh dính ngay dưới thanh menu, hiện tên mục đang đọc và vạch tiến độ; chạm để mở danh sách mục.
 * Đặt ở page với `sticky top-[72px]`; chỉ dính trong cột bài viết rồi trôi đi cùng trang.
 */
export function PostTocMobile({ items, title }: { items: TocItem[]; title: string }) {
  const [active, setActive] = useActiveHeading(items, 140);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const index = Math.max(0, items.findIndex((i) => i.id === active));
  const current = items[index];

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="post-toc-mobile"
        className="relative flex w-full items-center gap-3 overflow-hidden rounded-xl border border-line bg-bg/80 px-4 py-3 text-left backdrop-blur-xl backdrop-saturate-150"
      >
        <span className="min-w-0 flex-1">
          <span className={`block ${eyebrow} text-[10px]`}>{title}</span>
          <span className="mt-1.5 block truncate text-sm font-medium text-fg">{current?.label}</span>
        </span>
        <span className="shrink-0 font-mono text-[11px] tabular-nums text-subtle">
          {index + 1}/{items.length}
        </span>
        <ChevronDown className={cn("size-4 shrink-0 text-muted transition-transform duration-200", open && "rotate-180")} />
        {/* tiến độ theo số mục đã đọc */}
        <span
          aria-hidden
          className="absolute bottom-0 left-0 h-0.5 bg-accent transition-[width] duration-300"
          style={{ width: `${((index + 1) / items.length) * 100}%` }}
        />
      </button>

      {open && (
        <div
          id="post-toc-mobile"
          className="absolute inset-x-0 top-full mt-2 max-h-[60dvh] overflow-y-auto rounded-xl border border-line bg-surface/95 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl"
        >
          <TocList
            items={items}
            active={active}
            label={title}
            onPick={(id) => {
              setActive(id);
              setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
