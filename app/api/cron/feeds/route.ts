import { revalidateTag } from "next/cache";
import { FEEDS_TAG } from "@/lib/feeds";
import { routes } from "@/lib/site";

/**
 * Vercel Cron (xem vercel.json): mỗi sáng xoá cache feed rồi gọi lại các trang dùng nó,
 * để blog luôn có tin mới kể cả khi đêm qua không ai truy cập.
 *
 * Bảo vệ: nếu đặt biến môi trường CRON_SECRET trên Vercel, Vercel tự gửi
 * `Authorization: Bearer <CRON_SECRET>` và chỉ request đó được chấp nhận.
 * Chưa đặt thì chỉ nhận request từ Vercel Cron (user-agent vercel-cron).
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const authorized = secret
    ? request.headers.get("authorization") === `Bearer ${secret}`
    : (request.headers.get("user-agent") ?? "").startsWith("vercel-cron");
  if (!authorized) return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });

  // expire: 0 → request kế tiếp lấy dữ liệu mới ngay, không phục vụ bản cũ
  revalidateTag(FEEDS_TAG, { expire: 0 });

  // Gọi lại các trang để tạo sẵn bản mới cho người truy cập đầu tiên
  const warmed: Record<string, number> = {};
  for (const path of [routes.blog, routes.home]) {
    try {
      const res = await fetch(new URL(path, request.url), { cache: "no-store", signal: AbortSignal.timeout(50_000) });
      warmed[path] = res.status;
    } catch {
      warmed[path] = 0;
    }
  }
  return Response.json({ ok: true, revalidated: FEEDS_TAG, warmed });
}
