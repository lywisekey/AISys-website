import type { ReactNode } from "react";
import type { ProductSlug } from "@/lib/site";

/*
 * Minh hoạ vẽ bằng SVG, không dùng ảnh stock hay ảnh của bài gốc.
 * - TopicVisual: hình chung theo chủ đề, mỗi chủ đề có 3 biến thể để các thẻ liền nhau không trùng.
 * - PostVisual: hình riêng cho từng bài AISys, vẽ theo nội dung bài; bài chưa có hình riêng dùng TopicVisual.
 * Không đặt số liệu minh hoạ trong hình.
 */

const C = {
  security: "#34D399",
  factory: "#8B5CF6",
  agents: "var(--accent)",
  agentsSoft: "var(--accent-soft)",
  seo: "#22D3EE",
  bad: "#F87171",
  warn: "#FBBF24",
};
const ink = (p: number) => `color-mix(in srgb, var(--ink) ${p}%, transparent)`;
const tint = (c: string, p: number) => `color-mix(in srgb, ${c} ${p}%, transparent)`;

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 bg-surface-2">
      <div aria-hidden className="bg-dots absolute inset-0 opacity-70" />
      <svg viewBox="0 0 320 160" className="absolute inset-0 h-full w-full" fill="none" aria-hidden>
        {children}
      </svg>
    </div>
  );
}

function Box({ x, y, w, h, stroke = ink(14), rx = 8 }: { x: number; y: number; w: number; h: number; stroke?: string; rx?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={rx} className="fill-surface" style={{ stroke }} />;
}

/** Các vạch ngang thay cho dòng chữ. */
function Bars({ x, y, widths, gap = 7, strong = 25 }: { x: number; y: number; widths: number[]; gap?: number; strong?: number }) {
  return (
    <>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height="3" rx="1.5" style={{ fill: ink(i === 0 ? strong : 12) }} />
      ))}
    </>
  );
}

function Label({ x, y, children, anchor = "middle" }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className="fill-ink/50 font-mono text-[8px]" style={{ stroke: "none" }}>
      {children}
    </text>
  );
}

function Flow({ d, color, width = 1 }: { d: string; color: string; width?: number }) {
  return <path d={d} style={{ stroke: color }} strokeWidth={width} strokeDasharray="3 4" className="dash-flow" />;
}

function Check({ x, y, color, s = 1 }: { x: number; y: number; color: string; s?: number }) {
  return (
    <path
      d={`M${x - 5 * s} ${y} l${3.5 * s} ${3.5 * s} l${7 * s} -${7 * s}`}
      style={{ stroke: color }}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function Cross({ x, y, color }: { x: number; y: number; color: string }) {
  return <path d={`M${x - 4} ${y - 4} l8 8 M${x + 4} ${y - 4} l-8 8`} style={{ stroke: color }} strokeWidth="1.8" strokeLinecap="round" />;
}

function Shield({ cx, cy, color, s = 1 }: { cx: number; cy: number; color: string; s?: number }) {
  return (
    <path
      d={`M${cx} ${cy - 16 * s} l${12 * s} ${5 * s} v${9 * s} c0 ${8 * s} -${5 * s} ${13 * s} -${12 * s} ${16 * s} c-${7 * s} -${3 * s} -${12 * s} -${8 * s} -${12 * s} -${16 * s} v-${9 * s} z`}
      className="fill-surface"
      style={{ stroke: color }}
    />
  );
}

function Cylinder({ cx, cy, color = ink(20) }: { cx: number; cy: number; color?: string }) {
  return (
    <g style={{ stroke: color }}>
      <path d={`M${cx - 14} ${cy - 12} v24 a14 5 0 0 0 28 0 v-24`} className="fill-surface" />
      <ellipse cx={cx} cy={cy - 12} rx="14" ry="5" className="fill-surface" />
      <path d={`M${cx - 14} ${cy} a14 5 0 0 0 28 0`} />
    </g>
  );
}

/* ---------- hình chung theo chủ đề (3 biến thể mỗi chủ đề) ---------- */

const SecurityLayers = () => (
  <g strokeWidth="1">
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <rect
        key={i}
        x={160 - 18 - i * 14}
        y={80 - 18 - i * 9}
        width={36 + i * 28}
        height={36 + i * 18}
        rx={10 + i * 2}
        style={{ stroke: i === 0 ? C.security : ink(+(14 - i * 1.6).toFixed(1)) }}
      />
    ))}
    <Check x={161} y={80} color={C.security} />
  </g>
);

const SecurityLock = () => (
  <g>
    {[36, 62, 214, 240].map((x, i) => (
      <Bars key={x} x={x} y={52 + (i % 2) * 10} widths={[44, 30, 38, 24, 34]} gap={9} strong={14} />
    ))}
    <path d="M146 74 v-10 a14 14 0 0 1 28 0 v10" style={{ stroke: ink(30) }} strokeWidth="1.5" />
    <Box x={134} y={74} w={52} h={42} stroke={C.security} rx={9} />
    <circle cx="160" cy="91" r="4" style={{ fill: C.security }} />
    <rect x="158.5" y="93" width="3" height="10" rx="1.5" style={{ fill: C.security }} />
    <Flow d="M24 128 H296" color={tint(C.security, 50)} />
  </g>
);

const SecurityScan = () => (
  <g>
    <Box x={56} y={24} w={176} h={112} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
      <g key={i}>
        {i === 4 && <rect x="57" y={36 + i * 12 - 4} width="174" height="11" style={{ fill: tint(C.bad, 12) }} />}
        <rect x="66" y={36 + i * 12} width="6" height="3" rx="1.5" style={{ fill: ink(10) }} />
        <rect
          x={80 + (i % 3) * 10}
          y={36 + i * 12}
          width={[90, 60, 110, 70, 84, 50, 96, 64][i]}
          height="3"
          rx="1.5"
          style={{ fill: i === 4 ? C.bad : ink(i % 2 ? 12 : 20) }}
        />
      </g>
    ))}
    <circle cx="236" cy="96" r="20" className="fill-surface" style={{ stroke: C.security }} strokeWidth="1.5" />
    <path d="M250 110 l16 16" style={{ stroke: C.security }} strokeWidth="3" strokeLinecap="round" />
    <Cross x={236} y={96} color={C.bad} />
  </g>
);

const FactoryPipeline = () => (
  <g>
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <Box x={30 + i * 72} y={62} w={44} h={36} stroke={i === 1 ? C.factory : ink(14)} />
        <Bars x={40 + i * 72} y={76} widths={[24 - (i % 2) * 8, 14]} />
        {i < 3 && <Flow d={`M${74 + i * 72} 80 H${102 + i * 72}`} color={tint(C.factory, 60)} />}
      </g>
    ))}
  </g>
);

const FactoryDiff = () => (
  <g>
    <Box x={48} y={22} w={224} h={116} />
    <path d="M48 38 H272" style={{ stroke: ink(10) }} />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={60 + i * 9} cy="30" r="2.5" style={{ fill: ink(14) }} />
    ))}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => {
      const kind = i === 2 || i === 3 ? "del" : i === 4 || i === 5 ? "add" : "ctx";
      const color = kind === "del" ? C.bad : kind === "add" ? C.security : ink(16);
      return (
        <g key={i}>
          {kind !== "ctx" && <rect x="49" y={46 + i * 12} width="222" height="11" style={{ fill: tint(color, 12) }} />}
          {kind !== "ctx" && <rect x="58" y={50.5 + i * 12} width="6" height="2" style={{ fill: color }} />}
          {kind === "add" && <rect x="60" y={48.5 + i * 12} width="2" height="6" style={{ fill: color }} />}
          <rect
            x={74 + (i % 2) * 10}
            y={50 + i * 12}
            width={[96, 70, 120, 88, 110, 76, 60][i]}
            height="3"
            rx="1.5"
            style={{ fill: kind === "ctx" ? color : tint(color, 70) }}
          />
        </g>
      );
    })}
  </g>
);

const FactoryBranches = () => (
  <g>
    <path d="M36 96 H284" style={{ stroke: ink(20) }} strokeWidth="1.5" />
    <path d="M100 96 C118 96 118 52 136 52 H196 C214 52 214 96 232 96" style={{ stroke: C.factory }} strokeWidth="1.5" />
    {[60, 100, 168, 232, 272].map((x) => (
      <circle key={x} cx={x} cy="96" r="6" className="fill-surface" style={{ stroke: x === 232 ? C.factory : ink(30) }} strokeWidth="1.5" />
    ))}
    {[146, 186].map((x) => (
      <circle key={x} cx={x} cy="52" r="6" className="fill-surface" style={{ stroke: C.factory }} strokeWidth="1.5" />
    ))}
    <Box x={148} y={112} w={56} h={22} rx={6} stroke={tint(C.security, 60)} />
    <Check x={164} y={123} color={C.security} s={0.7} />
    <rect x="174" y="121.5" width="20" height="3" rx="1.5" style={{ fill: ink(16) }} />
  </g>
);

const AgentsHub = () => (
  <g>
    <circle cx="160" cy="78" r="16" className="fill-surface" style={{ stroke: C.agents }} />
    <circle cx="160" cy="78" r="4" style={{ fill: C.agentsSoft }} />
    {(
      [
        [70, 40, "ERP"],
        [250, 40, "RBAC"],
        [70, 118, "Audit"],
        [250, 118, "HITL"],
      ] as const
    ).map(([x, y, label]) => (
      <g key={label}>
        <Flow d={`M160 78 L${x} ${y}`} color={tint(C.agentsSoft, 45)} />
        <Box x={x - 24} y={y - 11} w={48} h={22} rx={6} />
        <Label x={x} y={y + 3}>
          {label}
        </Label>
      </g>
    ))}
  </g>
);

const AgentsChat = () => (
  <g>
    <Box x={150} y={18} w={140} h={28} rx={12} />
    <Bars x={162} y={27} widths={[100, 70]} gap={7} />
    <Box x={30} y={58} w={170} h={52} rx={12} stroke={C.agents} />
    <Bars x={42} y={68} widths={[120, 90]} gap={7} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={42 + i * 50} y="86" width="42" height="16" rx="5" className="fill-surface" style={{ stroke: tint(C.agentsSoft, 60) }} />
        <circle cx={51 + i * 50} cy="94" r="3" style={{ fill: C.agentsSoft }} />
        <rect x={58 + i * 50} y="92.5" width="20" height="3" rx="1.5" style={{ fill: ink(16) }} />
      </g>
    ))}
    <Box x={150} y={122} w={110} h={24} rx={12} />
    <Bars x={162} y={131} widths={[80]} />
  </g>
);

const AgentsTree = () => (
  <g>
    <Box x={134} y={18} w={52} h={26} stroke={C.agents} />
    <circle cx="148" cy="31" r="4" style={{ fill: C.agentsSoft }} />
    <rect x="156" y="29.5" width="22" height="3" rx="1.5" style={{ fill: ink(20) }} />
    {[72, 160, 248].map((x, i) => (
      <g key={x}>
        <Flow d={`M160 44 C160 58 ${x} 54 ${x} 70`} color={tint(C.agentsSoft, 50)} />
        <Box x={x - 24} y={70} w={48} h={24} rx={7} />
        <Bars x={x - 14} y={79} widths={[28 - i * 4]} />
        {[-14, 0, 14].map((dx) => (
          <g key={dx}>
            <path d={`M${x} 94 L${x + dx} 120`} style={{ stroke: ink(12) }} />
            <circle cx={x + dx} cy="124" r="4" className="fill-surface" style={{ stroke: ink(24) }} />
          </g>
        ))}
      </g>
    ))}
  </g>
);

const SeoBars = () => (
  <g>
    {[18, 22, 20, 30, 34, 44, 52, 64].map((h, i) => (
      <rect key={i} x={58 + i * 26} y={118 - h} width="14" height={h} rx="3" style={{ fill: i === 7 ? C.seo : ink(12) }} />
    ))}
    <Flow d="M65 96 L91 92 L117 94 L143 84 L169 80 L195 70 L221 62 L247 50" color={C.seo} width={1.5} />
  </g>
);

const SeoResults = () => (
  <g>
    <Box x={40} y={20} w={240} h={26} rx={13} />
    <circle cx="58" cy="32" r="5" style={{ stroke: ink(40) }} strokeWidth="1.5" />
    <path d="M62 36 l4 4" style={{ stroke: ink(40) }} strokeWidth="1.5" strokeLinecap="round" />
    <rect x="74" y="31.5" width="120" height="3" rx="1.5" style={{ fill: ink(18) }} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        {i === 0 && <rect x="40" y="56" width="240" height="30" rx="8" style={{ fill: tint(C.seo, 8), stroke: tint(C.seo, 50) }} />}
        <rect x="52" y={64 + i * 30} width={[110, 90, 100][i]} height="4" rx="2" style={{ fill: i === 0 ? C.seo : ink(22) }} />
        <rect x="52" y={74 + i * 30} width={[190, 170, 150][i]} height="3" rx="1.5" style={{ fill: ink(10) }} />
      </g>
    ))}
  </g>
);

const SEO_NODES: [number, number][] = [
  [64, 44],
  [52, 112],
  [118, 132],
  [232, 30],
  [270, 92],
  [214, 132],
];

const SeoGraph = () => (
  <g>
    {SEO_NODES.map(([x, y], i) => (
      <g key={i}>
        <Flow d={`M${x} ${y} L160 80`} color={tint(C.seo, 45)} />
        <Box x={x - 16} y={y - 10} w={32} h={20} rx={5} />
        <rect x={x - 9} y={y - 1.5} width="18" height="3" rx="1.5" style={{ fill: ink(16) }} />
      </g>
    ))}
    <Box x={130} y={60} w={60} h={40} rx={9} stroke={C.seo} />
    <Bars x={142} y={72} widths={[36, 26, 30]} gap={7} />
  </g>
);

const TOPIC_VARIANTS: Record<ProductSlug, (() => ReactNode)[]> = {
  "ai-security": [SecurityLayers, SecurityLock, SecurityScan],
  "software-factory": [FactoryPipeline, FactoryDiff, FactoryBranches],
  "ai-agents": [AgentsHub, AgentsChat, AgentsTree],
  "ai-seo": [SeoBars, SeoResults, SeoGraph],
};

/** Gán biến thể theo thứ tự xuất hiện trong từng chủ đề, để thẻ cùng chủ đề liền nhau không trùng hình. */
export function variantsByTopic<T extends { topic: ProductSlug }>(items: T[]): number[] {
  const seen: Partial<Record<ProductSlug, number>> = {};
  return items.map((it) => {
    const n = seen[it.topic] ?? 0;
    seen[it.topic] = n + 1;
    return n;
  });
}

export function TopicVisual({ topic, variant = 0 }: { topic: ProductSlug; variant?: number }) {
  const list = TOPIC_VARIANTS[topic];
  const Scene = list[variant % list.length];
  return (
    <Frame>
      <Scene />
    </Frame>
  );
}

/* ---------- hình riêng cho từng bài AISys ---------- */

/** AgentCore: request đi qua gateway có policy, một request bị chặn trước khi tới agent. */
const GuardrailsGateway = () => (
  <g>
    {[49, 80, 111].map((y, i) => (
      <g key={y}>
        <Box x={20} y={y - 9} w={58} h={18} rx={9} stroke={i === 1 ? tint(C.bad, 60) : ink(14)} />
        <rect x="30" y={y - 1.5} width={[34, 26, 38][i]} height="3" rx="1.5" style={{ fill: i === 1 ? tint(C.bad, 70) : ink(18) }} />
        <Flow d={`M78 ${y} H134`} color={i === 1 ? tint(C.bad, 60) : ink(24)} />
        {i !== 1 && <Flow d={`M186 ${y} C210 ${y} 214 80 238 80`} color={tint(C.security, 70)} />}
      </g>
    ))}
    <Box x={134} y={26} w={52} h={108} rx={10} stroke={C.security} />
    <Shield cx={160} cy={74} color={C.security} />
    <Check x={160} y={73} color={C.security} s={0.8} />
    <Label x={160} y={118}>
      policy
    </Label>
    <circle cx="200" cy="80" r="9" className="fill-surface" style={{ stroke: tint(C.bad, 60) }} />
    <Cross x={200} y={80} color={C.bad} />
    <Box x={238} y={56} w={62} h={48} rx={10} />
    <circle cx="269" cy="74" r="8" className="fill-surface" style={{ stroke: C.agents }} />
    <circle cx="269" cy="74" r="2.5" style={{ fill: C.agentsSoft }} />
    <Label x={269} y={96}>
      agent
    </Label>
  </g>
);

/** Copilot Fusion: tác vụ qua bộ định tuyến, tới một hay nhiều model, rồi tới bước review. */
const FusionRouting = () => (
  <g>
    <Box x={18} y={62} w={56} h={36} />
    <Bars x={28} y={74} widths={[34, 22]} />
    <Label x={46} y={114}>
      task
    </Label>
    <Flow d="M74 80 H108" color={tint(C.factory, 60)} />
    <path d="M128 60 L148 80 L128 100 L108 80 Z" className="fill-surface" style={{ stroke: C.factory }} />
    <circle cx="128" cy="80" r="3" style={{ fill: C.factory }} />
    <Label x={128} y={116}>
      router
    </Label>
    {[40, 80, 120].map((y, i) => (
      <g key={y}>
        <Flow d={`M148 80 C170 80 172 ${y} 194 ${y}`} color={i < 2 ? tint(C.factory, 70) : ink(16)} />
        <Box x={194} y={y - 13} w={54} h={26} rx={7} stroke={i < 2 ? C.factory : ink(14)} />
        <circle cx={206} cy={y} r="4" style={{ fill: i < 2 ? tint(C.factory, 80) : ink(16) }} />
        <rect x="214" y={y - 1.5} width={[24, 18, 22][i]} height="3" rx="1.5" style={{ fill: ink(18) }} />
        {i < 2 && <Flow d={`M248 ${y} C262 ${y} 264 80 274 80`} color={tint(C.factory, 60)} />}
      </g>
    ))}
    <circle cx="286" cy="80" r="12" className="fill-surface" style={{ stroke: C.security }} />
    <Check x={286} y={80} color={C.security} s={0.8} />
    <Label x={286} y={106}>
      review
    </Label>
  </g>
);

/** Qubot: trả lời từng request, rồi học thêm qua vòng lặp hằng đêm và hằng tuần. */
const QubotLoops = () => (
  <g>
    <path d="M28 36 H292" style={{ stroke: ink(18) }} />
    <Label x={28} y={24} anchor="start">
      requests
    </Label>
    {[64, 112, 160, 208, 256].map((x) => (
      <circle key={x} cx={x} cy="36" r="5" className="fill-surface" style={{ stroke: C.agents }} />
    ))}
    {[104, 216].map((cx, i) => (
      <g key={cx}>
        <path d={`M${cx} 41 V80`} style={{ stroke: ink(14) }} strokeDasharray="2 3" />
        <circle cx={cx} cy="104" r="24" style={{ stroke: i === 0 ? C.agents : C.agentsSoft }} strokeDasharray="4 4" className="dash-flow" />
        <Label x={cx} y={107}>
          {i === 0 ? "nightly" : "weekly"}
        </Label>
      </g>
    ))}
    <path d="M128 104 H146 M174 104 H192" style={{ stroke: ink(18) }} />
    {[0, 1, 2].map((i) => (
      <rect key={i} x="146" y={93 + i * 8} width="28" height="6" rx="2" className="fill-surface" style={{ stroke: i === 0 ? C.agents : ink(22) }} />
    ))}
  </g>
);

/** Search Console API: truy vấn với searchType generativeAi trả về số liệu theo thời gian. */
const SearchConsoleApi = () => (
  <g>
    <Box x={22} y={28} w={122} h={104} />
    <path d="M22 44 H144" style={{ stroke: ink(10) }} />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={34 + i * 9} cy="36" r="2.5" style={{ fill: ink(14) }} />
    ))}
    <Bars x={34} y={54} widths={[60, 44]} gap={8} strong={18} />
    <rect x="34" y="72" width="82" height="18" rx="5" style={{ fill: tint(C.seo, 10), stroke: C.seo }} />
    <text x="75" y="84" textAnchor="middle" className="font-mono text-[8px]" style={{ fill: C.seo, stroke: "none" }}>
      generativeAi
    </text>
    <Bars x={34} y={100} widths={[70, 50, 30]} gap={8} strong={12} />
    <Flow d="M144 80 H172" color={C.seo} />
    <Box x={172} y={28} w={126} h={104} />
    {[20, 26, 24, 34, 40, 48, 58].map((h, i) => (
      <rect key={i} x={186 + i * 15} y={118 - h} width="9" height={h} rx="2" style={{ fill: ink(12) }} />
    ))}
    <path d="M190 92 L205 88 L220 90 L235 80 L250 74 L265 66 L280 54" style={{ stroke: C.seo }} strokeWidth="1.5" />
    {[
      [190, 92],
      [235, 80],
      [280, 54],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="2.5" style={{ fill: C.seo }} />
    ))}
  </g>
);

/** AI search conversation: câu hỏi dài, câu trả lời AI dẫn nguồn từ trang web, video, diễn đàn, hình ảnh; nút Favorite. */
const AiSearchConversation = () => (
  <g>
    <Box x={112} y={18} w={186} h={32} rx={14} />
    <Bars x={126} y={27} widths={[150, 110]} gap={8} strong={22} />
    <Box x={22} y={60} w={206} h={84} rx={14} stroke={C.seo} />
    <path d="M36 66 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 z" style={{ fill: C.seo }} />
    <Bars x={56} y={72} widths={[140, 110]} gap={8} strong={20} />
    {[0, 1, 2, 3].map((i) => {
      const x = 34 + i * 47;
      return (
        <g key={i}>
          <rect x={x} y="102" width="40" height="30" rx="7" className="fill-surface" style={{ stroke: ink(16) }} />
          {i === 0 && (
            <>
              <rect x={x + 13} y="108" width="14" height="18" rx="2" style={{ stroke: ink(40) }} />
              <path d={`M${x + 16} 114 h8 M${x + 16} 118 h8 M${x + 16} 122 h5`} style={{ stroke: ink(30) }} />
            </>
          )}
          {i === 1 && <path d={`M${x + 16} 110 v14 l11 -7 z`} style={{ fill: ink(40) }} />}
          {i === 2 && <path d={`M${x + 11} 109 h18 v11 h-10 l-5 5 v-5 h-3 z`} style={{ stroke: ink(40) }} strokeLinejoin="round" />}
          {i === 3 && (
            <>
              <rect x={x + 11} y="109" width="18" height="15" rx="2" style={{ stroke: ink(40) }} />
              <path d={`M${x + 12} 122 l5 -6 l4 4 l3 -3 l4 5`} style={{ stroke: ink(40) }} strokeLinejoin="round" />
            </>
          )}
        </g>
      );
    })}
    <Flow d="M228 102 H248" color={tint(C.seo, 60)} />
    <circle cx="268" cy="102" r="20" className="fill-surface" style={{ stroke: C.seo }} />
    <path
      d="M268 91 l3.2 6.6 l7.2 1 l-5.2 5.1 l1.3 7.2 l-6.5 -3.4 l-6.5 3.4 l1.3 -7.2 l-5.2 -5.1 l7.2 -1 z"
      style={{ fill: tint(C.seo, 30), stroke: C.seo }}
      strokeLinejoin="round"
    />
    <Label x={268} y={136}>
      favorite
    </Label>
  </g>
);

/** Text-to-SQL: câu hỏi qua bộ đệm (trúng thì trả lời ngay), trượt thì viết SQL, lỗi thì sửa lại, rồi chạy trên database. */
const TextToSql = () => (
  <g>
    <Box x={14} y={64} w={54} h={32} rx={12} />
    <Bars x={24} y={74} widths={[34, 24]} gap={8} strong={22} />
    <Flow d="M68 80 H86" color={ink(24)} />
    <path d="M104 62 L122 80 L104 98 L86 80 Z" className="fill-surface" style={{ stroke: C.agents }} />
    <Label x={104} y={114}>
      cache
    </Label>
    <Flow d="M104 62 C104 22 280 22 280 54" color={C.agents} width={1.3} />
    <Label x={192} y={26}>
      hit
    </Label>
    <Flow d="M122 80 H150" color={ink(24)} />
    <Box x={150} y={64} w={48} h={32} rx={7} stroke={ink(20)} />
    <text x="174" y="83" textAnchor="middle" className="fill-ink/60 font-mono text-[9px]" style={{ stroke: "none" }}>
      SQL
    </text>
    <path d="M192 96 C202 124 146 124 156 96" style={{ stroke: C.warn }} strokeDasharray="3 3" className="dash-flow" />
    <path d="M153 101 l3 -5 l4 4" style={{ stroke: C.warn }} strokeLinecap="round" strokeLinejoin="round" />
    <Label x={174} y={132}>
      retry
    </Label>
    <Flow d="M198 80 H212" color={ink(24)} />
    <Cylinder cx={226} cy={80} />
    <Flow d="M240 80 H256" color={ink(24)} />
    <Box x={256} y={54} w={48} h={52} rx={10} stroke={C.agents} />
    <Check x={280} y={76} color={C.agents} />
    <rect x="268" y="88" width="24" height="3" rx="1.5" style={{ fill: ink(18) }} />
  </g>
);

const POST_SCENES: Record<string, () => ReactNode> = {
  "agentcore-third-party-guardrails": GuardrailsGateway,
  "github-copilot-fusion-model-routing": FusionRouting,
  "github-qubot-agent-learns-between-requests": QubotLoops,
  "search-console-api-generative-ai-performance": SearchConsoleApi,
  "google-ai-search-conversation": AiSearchConversation,
  "aws-self-correcting-text-to-sql-agent": TextToSql,
};

export function PostVisual({ slug, topic, variant = 0 }: { slug: string; topic: ProductSlug; variant?: number }) {
  const Scene = POST_SCENES[slug];
  if (!Scene) return <TopicVisual topic={topic} variant={variant} />;
  return (
    <Frame>
      <Scene />
    </Frame>
  );
}
