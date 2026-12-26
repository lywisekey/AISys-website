import { NextResponse, type NextRequest } from "next/server";

/**
 * Tiếng Anh ở đường dẫn gốc, tiếng Việt dưới /vi.
 *  - /vi/...  → giữ nguyên (route app/[lang] với lang = "vi")
 *  - /en/...  → chuyển hướng về đường dẫn không tiền tố (một URL chuẩn cho mỗi trang)
 *  - còn lại  → rewrite nội bộ sang /en/...
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/vi" || pathname.startsWith("/vi/")) return NextResponse.next();

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    // File metadata (icon, ảnh OG) do Next sinh ra dưới /en/... — phục vụ trực tiếp
    if (/\.[a-z0-9]+$/i.test(pathname) || pathname.includes("opengraph-image")) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Bỏ qua API, file nội bộ của Next, file tĩnh có đuôi, robots & sitemap
  matcher: ["/((?!api|_next|robots\\.txt|sitemap\\.xml|.*\\.[a-zA-Z0-9]+$).*)"],
};
