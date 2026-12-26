import Image from "next/image";
import Link from "next/link";
import { routes, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Logo AISYS (file gốc: /logo, các biến thể trong /public/brand).
 * Mỗi biến thể có 2 bản: "dark" (chữ trắng, mặc định) và "light" (navy) — tự đổi theo theme qua CSS.
 */
const VARIANTS = {
  horizontal: { file: "aisys-horizontal", width: 713, height: 160, className: "h-7 w-auto sm:h-8" },
  full: { file: "aisys-logo", width: 1555, height: 446, className: "h-14 w-auto" },
} as const;

export function Logo({
  variant = "horizontal",
  className,
  priority,
}: {
  variant?: keyof typeof VARIANTS;
  className?: string;
  priority?: boolean;
}) {
  const v = VARIANTS[variant];
  const alt = `${siteConfig.name} — Intelligent Systems`;

  return (
    <Link href={routes.home} className={cn("inline-flex shrink-0 items-center", className)} aria-label={`${siteConfig.name} — Trang chủ`}>
      <Image
        src={`/brand/${v.file}-dark.png`}
        alt={alt}
        width={v.width}
        height={v.height}
        priority={priority}
        className={cn(v.className, "light:hidden")}
      />
      <Image
        src={`/brand/${v.file}-light.png`}
        alt=""
        aria-hidden
        width={v.width}
        height={v.height}
        priority={priority}
        className={cn(v.className, "hidden light:block")}
      />
    </Link>
  );
}
