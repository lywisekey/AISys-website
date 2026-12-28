import type { NextConfig } from "next";

// `next dev` cần eval() (React dựng lại call stack) và WebSocket cho HMR; production không cần nên không mở.
const isDev = process.env.NODE_ENV !== "production";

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
          // microphone chỉ cho iframe chat (ringo.dxvn.tech) dùng, để gửi tin nhắn thoại; trang chính vẫn không có quyền.
          { key: "Permissions-Policy", value: 'geolocation=(), microphone=("https://ringo.dxvn.tech"), camera=(), payment=()' },
          // Không dùng includeSubDomains: chưa chắc mọi subdomain của aisys.vn đều có HTTPS (quyết định 2026-12-27).
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          // CSP áp dụng thật (audit F5): đã chạy Report-Only và crawl 15 trang × 2 vùng (US, DE có bấm Allow) ngày 2026-12-28, không có vi phạm.
          // Vẫn cho phép script inline vì Next/theme/GA dùng script inline. TO CONFIRM: chuyển sang nonce để bỏ 'unsafe-inline'.
          // Lưu ý: thêm dịch vụ ngoài (chat, video, font CDN...) thì phải thêm domain vào đây, nếu không trình duyệt sẽ chặn.
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://ringo.dxvn.tech`,
              // khung chat là iframe từ ringo.dxvn.tech
              "frame-src https://ringo.dxvn.tech",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data:",
              `connect-src 'self'${isDev ? " ws: wss:" : ""} https://*.googletagmanager.com https://www.google.com https://*.google-analytics.com https://*.analytics.google.com`,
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
