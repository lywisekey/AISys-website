import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // next/image: ưu tiên AVIF, WebP làm dự phòng (mặc định chỉ có WebP).
  images: { formats: ["image/avif", "image/webp"] },
  // Security headers giữ nguyên từ site cũ (vercel.json)
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "geolocation=(), microphone=(), camera=(), payment=()" },
          // Không dùng includeSubDomains: chưa chắc mọi subdomain của aisys.vn đều có HTTPS (quyết định 2026-12-27).
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          // CSP tối thiểu, chỉ gồm các chỉ thị không làm hỏng script inline của Next / theme.
          // TO CONFIRM: siết thêm script-src/style-src (cần nonce) sau khi thử ở chế độ Report-Only.
          { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'" },
          // CSP đầy đủ ở chế độ Report-Only: chỉ báo vi phạm (xem ở DevTools Console), không chặn. Cho phép inline vì Next/theme/GA dùng script inline.
          // TO CONFIRM: endpoint nhận báo cáo (report-uri/report-to) và theo dõi vi phạm một thời gian trước khi chuyển sang enforce (nên dùng nonce).
          {
            key: "Content-Security-Policy-Report-Only",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data:",
              "connect-src 'self' https://*.googletagmanager.com https://www.google.com https://*.google-analytics.com https://*.analytics.google.com",
              "base-uri 'self'",
              "object-src 'none'",
              "frame-ancestors 'self'",
              "form-action 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
