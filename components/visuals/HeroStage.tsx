"use client";

import { useEffect, useRef } from "react";

/**
 * Nền hero: một nhóm AI agent làm việc cùng nhau trên mặt lưới nghiêng (kiểu Software Factory: Planner → BA → Dev →
 * Reviewer → QA → DevOps, cùng Pentest và SEO). Các "gói việc" có nhãn (spec, PR, tests…) chạy giữa các agent.
 * Thuần trang trí: aria-hidden, không có số liệu. Gói việc dùng SVG <animateMotion>; dừng (pauseAnimations) khi hero
 * ra khỏi màn hình hoặc khi người dùng bật giảm chuyển động.
 */

const W = 1500;
const H = 620;

type Agent = { id: string; role: string; x: number; y: number; c: string; thinking?: boolean };

const AGENTS: Agent[] = [
  { id: "plan", role: "Planner", x: 750, y: 300, c: "#8b87f5", thinking: true },
  { id: "ba", role: "BA", x: 470, y: 150, c: "#3B82F6" },
  { id: "dev1", role: "Dev", x: 290, y: 340, c: "#8B5CF6", thinking: true },
  { id: "dev2", role: "Dev", x: 540, y: 500, c: "#8B5CF6" },
  { id: "rev", role: "Reviewer", x: 920, y: 500, c: "#C084FC" },
  { id: "qa", role: "QA", x: 1150, y: 370, c: "#F59E0B", thinking: true },
  { id: "ops", role: "DevOps", x: 1060, y: 150, c: "#38BDF8" },
  { id: "sec", role: "Pentest", x: 1290, y: 560, c: "#10B981" },
  { id: "seo", role: "SEO", x: 1330, y: 190, c: "#22D3EE" },
];
const A = Object.fromEntries(AGENTS.map((a) => [a.id, a]));

/** Ai chuyển việc gì cho ai. dur/begin lệch nhau để nhìn như các agent làm song song. */
const FLOWS: { from: string; to: string; label: string; dur: number; begin: number; bend: number }[] = [
  { from: "plan", to: "ba", label: "goal", dur: 3.2, begin: 0, bend: -60 },
  { from: "ba", to: "dev1", label: "spec", dur: 3.4, begin: -1.1, bend: 50 },
  { from: "ba", to: "dev2", label: "spec", dur: 3.8, begin: -2.3, bend: -40 },
  { from: "dev1", to: "rev", label: "PR", dur: 4.6, begin: -0.6, bend: 120 },
  { from: "dev2", to: "rev", label: "PR", dur: 3.6, begin: -2.9, bend: 50 },
  { from: "rev", to: "qa", label: "approved", dur: 3.4, begin: -1.7, bend: 40 },
  { from: "qa", to: "ops", label: "tests ✓", dur: 3.2, begin: -0.4, bend: -50 },
  { from: "ops", to: "plan", label: "deployed", dur: 3.6, begin: -2.6, bend: -50 },
  { from: "rev", to: "sec", label: "scan", dur: 3.4, begin: -3.1, bend: 40 },
  { from: "sec", to: "dev2", label: "finding", dur: 4.8, begin: -1.4, bend: 90 },
  { from: "plan", to: "seo", label: "brief", dur: 4.4, begin: -3.6, bend: -90 },
  { from: "seo", to: "ops", label: "article", dur: 3.0, begin: -0.9, bend: 40 },
];

function pathOf(f: (typeof FLOWS)[number]) {
  const a = A[f.from];
  const b = A[f.to];
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  // điểm điều khiển lệch vuông góc với đoạn thẳng để đường cong mềm
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const cx = mx + (-dy / len) * f.bend;
  const cy = my + (dx / len) * f.bend;
  return `M ${a.x} ${a.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x} ${b.y}`;
}

function Scene() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="overflow-visible">
      <defs>
        {AGENTS.map((a) => (
          <radialGradient key={a.id} id={`hs-glow-${a.id}`}>
            <stop offset="0" stopColor={a.c} stopOpacity={0.45} />
            <stop offset="1" stopColor={a.c} stopOpacity={0} />
          </radialGradient>
        ))}
      </defs>

      {/* đường nối + gói việc */}
      {FLOWS.map((f, i) => {
        const d = pathOf(f);
        const c = A[f.from].c;
        const id = `hs-flow-${i}`;
        return (
          <g key={id}>
            <path id={id} d={d} fill="none" stroke={c} strokeOpacity={0.16} strokeWidth={1.5} strokeDasharray="4 7" />
            <g opacity={0}>
              <circle r={16} fill={c} fillOpacity={0.14} />
              <circle r={5} fill={c} />
              <text y={-14} textAnchor="middle" fill={c} className="font-mono text-[15px]">
                {f.label}
              </text>
              <animateMotion
                dur={`${f.dur}s`}
                begin={`${f.begin}s`}
                repeatCount="indefinite"
                keyPoints="0;1"
                keyTimes="0;1"
                calcMode="spline"
                keySplines="0.45 0 0.55 1"
              >
                <mpath href={`#${id}`} />
              </animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.85;1" dur={`${f.dur}s`} begin={`${f.begin}s`} repeatCount="indefinite" />
            </g>
          </g>
        );
      })}

      {/* các agent */}
      {AGENTS.map((a, i) => {
        const begin = `${(-i * 0.45).toFixed(2)}s`;
        return (
          <g key={a.id} transform={`translate(${a.x} ${a.y})`}>
            <circle r={70} fill={`url(#hs-glow-${a.id})`} />
            <circle r={14} fill="none" stroke={a.c} strokeOpacity={0.6}>
              <animate attributeName="r" values="14;40" dur="2.8s" begin={begin} repeatCount="indefinite" />
              <animate attributeName="stroke-opacity" values="0.6;0" dur="2.8s" begin={begin} repeatCount="indefinite" />
            </circle>
            <circle r={13} fill={a.c} fillOpacity={0.22} stroke={a.c} strokeWidth={1.5} />
            <circle r={5.5} fill={a.c} />
            <text y={44} textAnchor="middle" fill={a.c} className="font-mono text-[17px] font-medium uppercase tracking-[0.14em]">
              {a.role}
            </text>
            {a.thinking && (
              <g transform="translate(-14 66)" className="text-subtle">
                {[0, 1, 2].map((k) => (
                  <circle key={k} cx={k * 14} cy={0} r={3} className="fill-current">
                    <animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" begin={`${k * 0.2}s`} repeatCount="indefinite" />
                  </circle>
                ))}
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function HeroStage({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const svg = el?.querySelector("svg");
    if (!el || !svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      svg.pauseAnimations();
      el.setAttribute("data-paused", "");
      return;
    }
    // ra khỏi màn hình thì dừng cả SMIL lẫn CSS animation
    const io = new IntersectionObserver(([e]) => {
      el.toggleAttribute("data-paused", !e.isIntersecting);
      if (e.isIntersecting) svg.unpauseAnimations();
      else svg.pauseAnimations();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className={`hero-stage pointer-events-none select-none overflow-hidden ${className ?? ""}`}>
      <div className="absolute inset-0 [perspective:1400px]">
        <div
          className="absolute left-1/2 top-[40%]"
          style={{ transform: "translate(-50%, -50%) rotateX(50deg) rotateZ(-8deg)", transformStyle: "preserve-3d" }}
        >
          <div className="hs-drift origin-center scale-[0.6] sm:scale-[0.86]">
            {/* mặt lưới làm "sàn" cho các agent */}
            <div className="bg-grid absolute -inset-[35%] [mask-image:radial-gradient(closest-side,#000,transparent)]" />
            <div className="relative">
              <Scene />
            </div>
          </div>
        </div>
      </div>
      {/* chiều sâu: phần xa (phía trên) và đáy bị làm mờ, rồi tan vào nền */}
      <div className="hero-stage-blur absolute inset-0" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--bg)_85%,transparent)_0%,transparent_22%,transparent_48%,var(--bg)_80%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--bg),transparent_18%,transparent_82%,var(--bg))]" />
    </div>
  );
}
