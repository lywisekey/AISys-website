import { NextResponse, type NextRequest } from "next/server";
import { GEO_COOKIE } from "@/lib/analytics";

/**
 * Tiếng Anh ở đường dẫn gốc, tiếng Việt dưới /vi.
 *  - /vi/...  → giữ nguyên (route app/[lang] với lang = "vi")
 *  - /en/...  → chuyển hướng về đường dẫn không tiền tố (một URL chuẩn cho mỗi trang)
 *  - còn lại  → rewrite nội bộ sang /en/...
 */
export function proxy(request: NextRequest) {
  return withGeo(request, route(request));
}

/**
 * Ghi mã quốc gia của khách (Vercel đoán từ IP) vào cookie để banner analytics biết có cần xin phép không.
 * Chỉ lưu 2 chữ cái, không lưu IP.
 */
function withGeo(request: NextRequest, res: NextResponse) {
  const country = request.headers.get("x-vercel-ip-country")?.toUpperCase();
  if (country && /^[A-Z]{2}$/.test(country) && request.cookies.get(GEO_COOKIE)?.value !== country) {
    res.cookies.set(GEO_COOKIE, country, { path: "/", maxAge: 60 * 60 * 24 * 30, sameSite: "lax", secure: true });
  }
  return res;
}

function route(request: NextRequest) {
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
