"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useHref, useLang } from "@/components/I18nProvider";
import { Logo } from "@/components/Logo";
import { BookingLink } from "@/components/ui/primitives";
import { buttonBase, buttonTone } from "@/components/ui/styles";
import { localizePath, locales, stripLocale } from "@/lib/i18n";
import { navItems, products, routes } from "@/lib/site";
import { cn } from "@/lib/utils";

const T = {
  en: {
    nav: "Main navigation",
    tagline: "4 modules running on one engineering platform",
    all: "All solutions",
    contact: "Contact",
    open: "Open menu",
    close: "Close menu",
    language: "Language",
    lang: "Language",
  },
  vi: {
    nav: "Điều hướng chính",
    tagline: "4 module vận hành trên cùng một nền tảng kỹ thuật",
    all: "Tất cả giải pháp",
    contact: "Liên hệ",
    open: "Mở menu",
    close: "Đóng menu",
    language: "Ngôn ngữ",
    lang: "Ngôn ngữ",
  },
};

/** Chuyển EN/VI, giữ nguyên trang đang xem. */
function LangSwitch({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const lang = useLang();
  const base = stripLocale(usePathname() || "/");
  return (
    <div role="group" aria-label={T[lang].lang} className={cn("flex h-9 items-center rounded-lg border border-line p-0.5", className)}>
      {locales.map((l) => (
        // Thẻ <a> thường (tải lại trang): đổi ngôn ngữ thay cả root layout (<html lang>),
        // và tránh router prefetch nhầm route giữa hai cây /vi và /(en).
        <a
          key={l}
          href={localizePath(l, base)}
          hrefLang={l}
          lang={l}
          onClick={onNavigate}
          aria-current={l === lang ? "true" : undefined}
          className={cn(
            "flex h-full items-center rounded-md px-2 font-mono text-[11px] uppercase tracking-wider transition-colors",
            l === lang ? "bg-ink/[0.08] text-fg" : "text-subtle hover:text-fg",
          )}
        >
          {l}
        </a>
      ))}
    </div>
  );
}

export function Navbar() {
  const lang = useLang();
  const t = T[lang];
  const href = useHref();
  const pathname = stripLocale(usePathname() || "/");
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openDropdown = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setDropdownOpen(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setDropdownOpen(false), 120);
  };

  const closeAll = () => {
    setDropdownOpen(false);
    setMobileOpen(false);
  };

  const isActive = (href: string) => href !== "/" && pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-300",
        scrolled || mobileOpen
          ? "border-line bg-bg/70 backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10 xl:px-16" aria-label={t.nav}>
        <Logo priority />

        {/* Desktop menu */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) =>
            item.dropdown ? (
              <li key={item.href} className="relative" onMouseEnter={openDropdown} onMouseLeave={scheduleClose}>
                <button
                  type="button"
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                  onClick={() => setDropdownOpen((v) => !v)}
                  className={cn(
                    "flex items-center gap-1 rounded-md px-3 py-2 text-sm transition-colors hover:text-fg",
                    dropdownOpen || isActive(item.href) ? "text-fg" : "text-muted",
                  )}
                >
                  {item.label[lang]}
                  <ChevronDown className={cn("size-3.5 transition-transform duration-200", dropdownOpen && "rotate-180")} />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                      <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="w-[600px] origin-top overflow-hidden rounded-2xl border border-line bg-surface/95 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.8)] light:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.18)] backdrop-blur-xl"
                      >
                        <div className="grid grid-cols-2 gap-1 p-2">
                          {products.map((p) => (
                            <Link
                              key={p.slug}
                              href={href(p.href)}
                              onClick={closeAll}
                              className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-ink/[0.04]"
                            >
                              <span
                                className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-ink/[0.03] transition-colors group-hover:border-ink/15"
                                style={{ color: p.tint }}
                              >
                                <p.icon className="size-4" />
                              </span>
                              <span className="min-w-0">
                                <span className="flex items-center gap-1.5 text-sm font-medium text-fg">
                                  {p.name}
                                  <ArrowRight className="size-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                                </span>
                                <span className="mt-0.5 block text-xs leading-relaxed text-muted">{p.short[lang]}</span>
                              </span>
                            </Link>
                          ))}
                        </div>
                        <div className="flex items-center justify-between border-t border-line bg-ink/[0.015] px-5 py-3">
                          <span className="text-xs text-subtle">{t.tagline}</span>
                          <Link href={href(routes.solutions)} onClick={closeAll} className="flex items-center gap-1 text-xs font-medium text-fg hover:text-accent-soft">
                            {t.all} <ArrowRight className="size-3" />
                          </Link>
                        </div>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </li>
            ) : (
              <li key={item.href}>
                <Link
                  href={href(item.href)}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm transition-colors hover:text-fg",
                    isActive(item.href) ? "text-fg" : "text-muted",
                  )}
                >
                  {item.label[lang]}
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-2">
          <LangSwitch className="hidden sm:flex" />
          {/* mobile: viên thuốc nhỏ để không lấn logo; từ sm: nút thường */}
          <BookingLink
            className={cn(buttonBase, buttonTone.primary, "h-8 rounded-full px-3.5 text-[13px] sm:h-9 sm:rounded-lg sm:px-4 sm:text-sm")}
          >
            {t.contact}
          </BookingLink>
          <button
            type="button"
            className="-mr-1.5 flex size-9 items-center justify-center rounded-full text-fg transition-colors hover:bg-ink/[0.06] md:hidden"
            aria-label={mobileOpen ? t.close : t.open}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-line md:hidden"
          >
            <div className="max-h-[calc(100dvh-4rem)] space-y-1 overflow-y-auto px-4 py-4">
              {navItems.map((item) =>
                item.dropdown ? (
                  <div key={item.href}>
                    <button
                      type="button"
                      onClick={() => setMobileSolutionsOpen((v) => !v)}
                      aria-expanded={mobileSolutionsOpen}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm text-fg hover:bg-ink/[0.04]"
                    >
                      {item.label[lang]}
                      <ChevronDown className={cn("size-4 text-muted transition-transform", mobileSolutionsOpen && "rotate-180")} />
                    </button>
                    {mobileSolutionsOpen && (
                      <div className="grid gap-1 pb-2 pl-2">
                        {products.map((p) => (
                          <Link key={p.slug} href={href(p.href)} onClick={closeAll} className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-ink/[0.04]">
                            <p.icon className="size-4 shrink-0" style={{ color: p.tint }} />
                            <span>
                              <span className="block text-sm text-fg">{p.name}</span>
                              <span className="block text-xs text-muted">{p.short[lang]}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link key={item.href} href={href(item.href)} onClick={closeAll} className="block rounded-lg px-3 py-3 text-sm text-fg hover:bg-ink/[0.04]">
                    {item.label[lang]}
                  </Link>
                ),
              )}
              {/* nút Liên hệ đã có trên thanh menu nên không lặp lại ở đây */}
              <div className="mt-2 flex items-center justify-between border-t border-line px-3 pt-4 sm:hidden">
                <span className="text-sm text-muted">{t.language}</span>
                <LangSwitch onNavigate={closeAll} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
