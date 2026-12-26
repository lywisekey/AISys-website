"use client";

import { useLang } from "@/components/I18nProvider";
import type { ProductSlug } from "@/lib/site";

const VISUAL: Record<ProductSlug, "security" | "factory" | "agents" | "seo"> = {
  "ai-security": "security",
  "software-factory": "factory",
  "ai-agents": "agents",
  "ai-seo": "seo",
};

/** Minh họa bằng code cho từng chủ đề — không dùng ảnh stock. */
export function TopicVisual({ topic }: { topic: ProductSlug }) {
  const kind = VISUAL[topic];
  const lang = useLang();
  return (
    <div className="absolute inset-0 bg-surface-2">
      <div aria-hidden className="bg-dots absolute inset-0 opacity-70" />
      <svg viewBox="0 0 320 160" className="absolute inset-0 h-full w-full" aria-hidden>
        {kind === "security" && (
          <g fill="none" strokeWidth="1">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <rect
                key={i}
                x={160 - 18 - i * 14}
                y={80 - 18 - i * 9}
                width={36 + i * 28}
                height={36 + i * 18}
                rx={10 + i * 2}
                style={{ stroke: i === 0 ? "#34D399" : `color-mix(in srgb, var(--ink) ${(14 - i * 1.6).toFixed(1)}%, transparent)` }}
                className="transition-all duration-700"
              />
            ))}
            <path d="M154 80l4 4 9-9" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="160" y="150" textAnchor="middle" className="fill-ink/30 font-mono text-[9px]">
              7 layers · input → context → output
            </text>
          </g>
        )}
        {kind === "factory" && (
          <g>
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect x={30 + i * 72} y="62" width="44" height="36" rx="8" className="fill-surface" style={{ stroke: i === 1 ? "#8B5CF6" : "color-mix(in srgb, var(--ink) 14%, transparent)" }} />
                <rect x={40 + i * 72} y="76" width={24 - (i % 2) * 8} height="3" rx="1.5" style={{ fill: "color-mix(in srgb, var(--ink) 25%, transparent)" }} />
                <rect x={40 + i * 72} y="83" width="14" height="3" rx="1.5" style={{ fill: "color-mix(in srgb, var(--ink) 12%, transparent)" }} />
                {i < 3 && <line x1={74 + i * 72} x2={102 + i * 72} y1="80" y2="80" stroke="rgba(139,92,246,0.5)" strokeDasharray="3 4" className="dash-flow" />}
              </g>
            ))}
            <text x="160" y="130" textAnchor="middle" className="fill-ink/30 font-mono text-[9px]">
              time-to-market −60%
            </text>
          </g>
        )}
        {kind === "agents" && (
          <g fill="none">
            <circle cx="160" cy="78" r="16" className="fill-surface" style={{ stroke: "var(--accent)" }} />
            <circle cx="160" cy="78" r="4" style={{ fill: "var(--accent-soft)" }} />
            {[
              [70, 40, "ERP"],
              [250, 40, "RBAC"],
              [70, 118, "Audit"],
              [250, 118, "HITL"],
            ].map(([x, y, label]) => (
              <g key={label as string}>
                <path
                  d={`M160 78 L${x} ${y}`}
                  style={{ stroke: "color-mix(in srgb, var(--accent-soft) 45%, transparent)" }}
                  strokeDasharray="3 5"
                  className="dash-flow"
                />
                <rect x={(x as number) - 24} y={(y as number) - 11} width="48" height="22" rx="6" className="fill-surface" style={{ stroke: "color-mix(in srgb, var(--ink) 14%, transparent)" }} />
                <text x={x as number} y={(y as number) + 3.5} textAnchor="middle" className="fill-ink/60 font-mono text-[9px]">
                  {label}
                </text>
              </g>
            ))}
          </g>
        )}
        {kind === "seo" && (
          <g fill="none">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <rect
                key={i}
                x={58 + i * 26}
                y={118 - [18, 22, 20, 30, 34, 44, 52, 64][i]}
                width="14"
                height={[18, 22, 20, 30, 34, 44, 52, 64][i]}
                rx="3"
                style={{ fill: i === 7 ? "#22D3EE" : "color-mix(in srgb, var(--ink) 12%, transparent)" }}
              />
            ))}
            <path d="M65 96 L91 92 L117 94 L143 84 L169 80 L195 70 L221 62 L247 50" stroke="#22D3EE" strokeWidth="1.5" strokeDasharray="3 4" className="dash-flow" />
            <text x="160" y="140" textAnchor="middle" className="fill-ink/30 font-mono text-[9px]">
              {lang === "vi" ? "vị trí 11 → 4 · index ✓" : "position 11 → 4 · indexed ✓"}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
