import { cn } from "@/lib/utils";

/** Class dùng chung cho nút — file không có "use client" để Server Components dùng được. */
const buttonBase =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

export const buttonStyles = {
  primary: cn(buttonBase, "h-10 px-4 bg-fg text-bg hover:bg-fg/90 hover:shadow-[0_0_0_4px_color-mix(in_srgb,var(--ink)_8%,transparent)]"),
  secondary: cn(
    buttonBase,
    "h-10 px-4 border border-line bg-ink/[0.03] text-fg hover:border-line-strong hover:bg-ink/[0.06]",
  ),
  ghost: cn(buttonBase, "h-8 px-3 text-muted hover:text-fg hover:bg-ink/[0.05]"),
};
