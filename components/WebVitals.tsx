"use client";

import { useReportWebVitals } from "next/web-vitals";

const METRICS = new Set(["LCP", "INP", "CLS", "FCP", "TTFB"]);

/**
 * Gửi Core Web Vitals của người dùng thật về GA4 (sự kiện LCP/INP/CLS/FCP/TTFB), vì site chưa đủ traffic để có dữ liệu CrUX.
 * Đi qua gtag nên vẫn tuân theo Consent Mode: chưa đồng ý thì Google chỉ nhận tín hiệu ẩn danh.
 */
export function WebVitals() {
  useReportWebVitals((metric) => {
    if (!METRICS.has(metric.name)) return;
    window.gtag?.("event", metric.name, {
      value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
      metric_id: metric.id,
      metric_value: metric.value,
      metric_rating: metric.rating,
      non_interaction: true,
    });
  });
  return null;
}
