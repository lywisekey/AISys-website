"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { useLang } from "@/components/I18nProvider";
import { getProduct, type ProductSlug } from "@/lib/site";

/**
 * Nền hero kiểu "sân khấu 3D": một mặt phẳng nghiêng chứa các bảng minh hoạ của 4 giải pháp, trôi chậm qua khung hình.
 * Mỗi bảng có màu (tint của sản phẩm) và chuyển động riêng. Thuần trang trí: aria-hidden, không có số liệu thật.
 * Chỉ dùng CSS animation (transform/opacity); dừng khi hero ra khỏi màn hình hoặc khi người dùng bật giảm chuyển động.
 */

const W = 340;
const H = 150;

/** Sinh số giả ngẫu nhiên cố định (cùng kết quả ở server và client, tránh lệch hydrate). */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const LABELS: Record<ProductSlug, { en: [string, string]; vi: [string, string] }> = {
  "ai-agents": { en: ["Agent workflows", "runs across CRM, ERP and docs"], vi: ["Luồng việc của agent", "chạy qua CRM, ERP, tài liệu"] },
  "software-factory": { en: ["Pull requests", "agents build, engineers review"], vi: ["Pull request", "agent làm, kỹ sư review"] },
  "ai-security": { en: ["Attack surface scan", "every finding verified"], vi: ["Quét bề mặt tấn công", "mỗi lỗ hổng đều được xác minh"] },
  "ai-seo": { en: ["Search visibility", "Google and AI answers"], vi: ["Hiện diện tìm kiếm", "Google và câu trả lời AI"] },
};

/* ───────── 4 hình minh hoạ, mỗi cái một kiểu chuyển động ───────── */

function AgentsArt({ c }: { c: string }) {
  const nodes = [
    [30, 75], [110, 30], [110, 120], [200, 55], [200, 105], [290, 40], [290, 80], [290, 120],
  ];
  const edges = [[0, 1], [0, 2], [1, 3], [2, 4], [1, 4], [3, 5], [3, 6], [4, 6], [4, 7]];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full">
      {edges.map(([a, b], i) => {
        const [x1, y1] = nodes[a];
        const [x2, y2] = nodes[b];
        const d = `M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={c} strokeOpacity={0.18} strokeWidth={1.2} />
            <path
              d={d}
              fill="none"
              stroke={c}
              strokeWidth={2.2}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="0.14 0.86"
              className="hs-flow"
              style={{ animationDelay: `${(i * -0.37).toFixed(2)}s`, animationDuration: `${2.2 + (i % 3) * 0.5}s` }}
            />
          </g>
        );
      })}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={9} fill={c} fillOpacity={0.12} />
          <circle cx={x} cy={y} r={4} fill={c} className="hs-blink" style={{ animationDelay: `${(i * 0.31).toFixed(2)}s` }} />
        </g>
      ))}
    </svg>
  );
}

function FactoryArt({ c }: { c: string }) {
  const r = rng(7);
  const bars = Array.from({ length: 14 }, (_, i) => ({ x: 14 + i * 23, h: 40 + r() * 90 }));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full">
      {[30, 70, 110].map((y) => (
        <line key={y} x1={0} x2={W} y1={y} y2={y} stroke={c} strokeOpacity={0.12} strokeDasharray="3 5" />
      ))}
      {bars.map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={H - b.h}
          width={9}
          height={b.h}
          rx={4.5}
          fill={c}
          fillOpacity={0.85}
          className="hs-grow"
          style={{ animationDelay: `${(i * -0.23).toFixed(2)}s` }}
        />
      ))}
    </svg>
  );
}

function SecurityArt({ c }: { c: string }) {
  const cols = 14;
  const rows = 5;
  const r = rng(21);
  const dots = Array.from({ length: cols * rows }, (_, i) => ({
    x: 18 + (i % cols) * 23,
    y: 22 + Math.floor(i / cols) * 26,
    hit: r() < 0.12,
  }));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full">
      {dots.map((d, i) =>
        d.hit ? (
          // lỗ hổng: đỏ khi vạch quét đi qua rồi chuyển về màu "đã xử lý"
          <circle
            key={i}
            cx={d.x}
            cy={d.y}
            r={4}
            className="hs-hit"
            style={{ "--hs-ok": c, animationDelay: `${((d.x / W) * 4 - 4).toFixed(2)}s` } as CSSProperties}
          />
        ) : (
          <circle key={i} cx={d.x} cy={d.y} r={2.4} fill={c} fillOpacity={0.35} />
        ),
      )}
      <g className="hs-scan">
        <rect x={-30} y={0} width={30} height={H} fill={`url(#hs-scan-${c.slice(1)})`} />
        <line x1={0} x2={0} y1={0} y2={H} stroke={c} strokeWidth={1.5} />
      </g>
      <defs>
        <linearGradient id={`hs-scan-${c.slice(1)}`} x1="0" x2="1">
          <stop offset="0" stopColor={c} stopOpacity={0} />
          <stop offset="1" stopColor={c} stopOpacity={0.3} />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SeoArt({ c }: { c: string }) {
  const r = rng(42);
  const dots = Array.from({ length: 46 }, (_, i) => {
    const t = i / 45;
    return { x: 12 + t * (W - 24) + (r() - 0.5) * 14, y: H - 18 - t * 100 - (r() - 0.5) * 34 };
  });
  const trend = `M 12 ${H - 22} C 120 ${H - 40}, 200 ${H - 80}, ${W - 12} ${H - 122}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full">
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={3} fill={c} className="hs-twinkle" style={{ animationDelay: `${((i * 0.17) % 3).toFixed(2)}s` }} />
      ))}
      <path d={trend} fill="none" stroke={c} strokeWidth={1.5} strokeDasharray="2 4" strokeOpacity={0.35} />
      <path d={trend} fill="none" stroke={c} strokeWidth={2} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" className="hs-draw" />
    </svg>
  );
}

const ART: Record<ProductSlug, (p: { c: string }) => ReactNode> = {
  "ai-agents": AgentsArt,
  "software-factory": FactoryArt,
  "ai-security": SecurityArt,
  "ai-seo": SeoArt,
};

function Panel({ slug }: { slug: ProductSlug }) {
  const lang = useLang();
  const p = getProduct(slug)!;
  const Art = ART[slug];
  const [title, sub] = LABELS[slug][lang];
  return (
    <div
      className="relative h-[230px] w-[380px] shrink-0 overflow-hidden rounded-2xl border border-line bg-surface/70 p-5"
      style={{ backgroundImage: `radial-gradient(120% 90% at 0% 0%, color-mix(in srgb, ${p.tint} 14%, transparent), transparent 60%)` }}
    >
      <div className="flex items-center gap-2">
        <span className="size-1.5 rounded-full" style={{ backgroundColor: p.tint }} />
        <span className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: p.tint }}>
          {p.name}
        </span>
      </div>
      <p className="mt-2 text-[17px] font-semibold tracking-tight text-fg">{title}</p>
      <p className="font-mono text-[11px] text-subtle">{sub}</p>
      <div className="absolute inset-x-5 bottom-4 h-[118px]">
        <Art c={p.tint} />
      </div>
    </div>
  );
}

const ROW_A: ProductSlug[] = ["ai-agents", "software-factory", "ai-security", "ai-seo"];
const ROW_B: ProductSlug[] = ["ai-security", "ai-seo", "ai-agents", "software-factory"];

function Row({ order, reverse, duration }: { order: ProductSlug[]; reverse?: boolean; duration: number }) {
  // nhân đôi danh sách để dải trôi liên tục (dịch đúng -50% rồi lặp)
  const items = [...order, ...order, ...order, ...order];
  return (
    <div className="hs-pan flex w-max gap-6" style={{ animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}>
      {items.map((s, i) => (
        <Panel key={i} slug={s} />
      ))}
    </div>
  );
}

export function HeroStage({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // ra khỏi màn hình thì dừng mọi animation trong sân khấu
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-paused", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className={`hero-stage pointer-events-none select-none overflow-hidden ${className ?? ""}`}>
      <div className="absolute inset-0 [perspective:1300px]">
        <div
          className="absolute left-1/2 top-[46%] flex flex-col gap-6"
          style={{ transform: "translate(-50%, -50%) rotateX(52deg) rotateZ(-14deg)", transformStyle: "preserve-3d" }}
        >
          <Row order={ROW_A} duration={80} />
          <Row order={ROW_B} duration={95} reverse />
          <Row order={ROW_A.slice().reverse()} duration={110} />
        </div>
      </div>
      {/* chiều sâu: phần xa (phía trên) và hai mép bị làm mờ, rồi tan vào nền */}
      <div className="hero-stage-blur absolute inset-0" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--bg)_85%,transparent)_0%,transparent_22%,transparent_48%,var(--bg)_80%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--bg),transparent_18%,transparent_82%,var(--bg))]" />
    </div>
  );
}
