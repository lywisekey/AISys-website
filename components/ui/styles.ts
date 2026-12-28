import { cn } from "@/lib/utils";

/** Class dùng chung cho nút — file không có "use client" để Server Components dùng được. */
export const buttonBase =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

/** buttonBase không có bo góc, kích thước, cỡ chữ; buttonTone chỉ có màu (không kích thước), để ghép với kích thước riêng mà không bị chọi class h-/px- (cn() không gộp class trùng). */
export const buttonTone = {
  primary: "bg-fg text-bg hover:bg-fg/90",
  secondary: "border border-line bg-ink/[0.03] text-fg hover:border-line-strong hover:bg-ink/[0.06]",
};

export const buttonStyles = {
  primary: cn(buttonBase, "h-10 rounded-lg px-4 text-sm bg-fg text-bg hover:bg-fg/90 hover:shadow-[0_0_0_4px_color-mix(in_srgb,var(--ink)_8%,transparent)]"),
  secondary: cn(
    buttonBase,
    "h-10 rounded-lg px-4 text-sm border border-line bg-ink/[0.03] text-fg hover:border-line-strong hover:bg-ink/[0.06]",
  ),
  ghost: cn(buttonBase, "h-8 rounded-lg px-3 text-sm text-muted hover:text-fg hover:bg-ink/[0.05]"),
};
