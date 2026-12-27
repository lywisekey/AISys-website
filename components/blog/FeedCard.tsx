import type { ProductSlug } from "@/lib/site";
import { getProduct } from "@/lib/site";

/** Nhãn chủ đề (chấm màu + tên giải pháp), dùng cho thẻ bài AISys và danh sách bài đọc. */
export function TopicChip({ topic }: { topic: ProductSlug }) {
  const p = getProduct(topic);
  if (!p) return null;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2 py-0.5 text-[11px] text-muted">
      <span className="size-1.5 rounded-full" style={{ backgroundColor: p.tint }} />
      {p.name}
    </span>
  );
}
