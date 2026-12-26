"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { Media } from "@/lib/media";
import { cn } from "@/lib/utils";

const noopSubscribe = () => () => {};

/**
 * Ảnh có khung + chú thích, bấm để phóng to (lightbox).
 * `aspect` cắt ảnh theo tỉ lệ cố định để lưới đều nhau; lightbox luôn hiện ảnh nguyên vẹn.
 */
export function MediaCard({
  media,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  aspect,
  priority,
  className,
}: {
  media: Media;
  sizes?: string;
  aspect?: string;
  priority?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  // true chỉ sau khi hydrate — portal không có ở bản render phía server
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <figure className={cn("group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-line-strong", className)}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Phóng to ảnh: ${media.alt}`}
        className="relative block w-full flex-1 cursor-zoom-in overflow-hidden bg-[#0b0c10]"
        style={{ aspectRatio: aspect ?? `${media.width} / ${media.height}` }}
      >
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-lg border border-white/15 bg-black/50 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
          <Maximize2 className="size-3.5" />
        </span>
      </button>
      <figcaption className="flex items-start justify-between gap-3 border-t border-line px-4 py-3">
        <span className="text-sm leading-snug text-muted">{media.caption}</span>
        <span className="shrink-0 rounded-full border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-subtle">
          {media.tag}
        </span>
      </figcaption>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={media.alt}
                className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Đóng"
                  className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="size-5" />
                </button>
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="flex max-h-full max-w-6xl flex-col items-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Image
                    src={media.src}
                    alt={media.alt}
                    width={media.width}
                    height={media.height}
                    sizes="100vw"
                    className="h-auto max-h-[80vh] w-auto rounded-xl border border-white/10 object-contain"
                  />
                  <p className="mt-4 max-w-2xl text-center text-sm text-white/70">{media.caption}</p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </figure>
  );
}
