"use client";

import { useEffect, useRef } from "react";

/**
 * Nền hero kiểu "quỹ đạo": các AI agent bay trên 3 vòng elip nghiêng quanh một lõi sáng, chuyển việc cho nhau
 * bằng các tia sáng vòng cung mang gói việc có nhãn (spec, PR, tests…). Agent phía sau nhỏ và mờ hơn để có chiều sâu.
 * Vẽ bằng canvas 2D; thuần trang trí (aria-hidden, không số liệu). Dừng vòng lặp khi hero ra khỏi màn hình;
 * khi người dùng bật giảm chuyển động thì chỉ vẽ một khung tĩnh.
 */

type Agent = { role: string; c: string; orbit: number; a: number };

const AGENTS: Agent[] = [
  { role: "Planner", c: "#8b87f5", orbit: 0, a: 0.4 },
  { role: "BA", c: "#3B82F6", orbit: 0, a: 3.5 },
  { role: "Dev", c: "#8B5CF6", orbit: 1, a: 0.2 },
  { role: "Dev", c: "#A78BFA", orbit: 1, a: 2.3 },
  { role: "Reviewer", c: "#C084FC", orbit: 1, a: 4.3 },
  { role: "QA", c: "#F59E0B", orbit: 2, a: 0.8 },
  { role: "DevOps", c: "#38BDF8", orbit: 2, a: 2.4 },
  { role: "Pentest", c: "#10B981", orbit: 2, a: 3.9 },
  { role: "SEO", c: "#22D3EE", orbit: 2, a: 5.4 },
];

/** bán kính (theo bề rộng khung) và tốc độ góc (rad/giây; âm = quay ngược) */
const ORBITS = [
  { r: 0.15, speed: 0.11 },
  { r: 0.27, speed: -0.07 },
  { r: 0.38, speed: 0.045 },
];

/** ai chuyển việc gì cho ai (theo chỉ số trong AGENTS) */
const FLOWS: [number, number, string][] = [
  [0, 1, "goal"],
  [1, 2, "spec"],
  [1, 3, "spec"],
  [2, 4, "PR"],
  [3, 4, "PR"],
  [4, 5, "approved"],
  [5, 6, "tests ✓"],
  [6, 0, "deployed"],
  [4, 7, "scan"],
  [7, 3, "finding"],
  [0, 8, "brief"],
  [8, 6, "article"],
];
const STEP = 0.85; // giây giữa hai lần chuyển việc
const TRAVEL = 2.1; // thời gian một gói việc bay
const PERIOD = FLOWS.length * STEP;

const SQUASH = 0.27; // độ dẹt của elip = độ nghiêng của mặt phẳng
const TILT = (-7 * Math.PI) / 180;
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

function hexA(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a.toFixed(3)})`;
}

export function HeroStage({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const canvas = cvs.current;
    const ctx = canvas?.getContext("2d");
    if (!el || !canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let ink = "255, 255, 255";
    let mono = "ui-monospace, monospace";
    const readTheme = () => {
      const cs = getComputedStyle(document.documentElement);
      const v = cs.getPropertyValue("--ink").trim();
      if (/^#[0-9a-f]{6}$/i.test(v)) {
        const n = parseInt(v.slice(1), 16);
        ink = `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
      }
      // ctx.font không hiểu var(): lấy tên font thật từ biến của next/font
      const f = getComputedStyle(document.body).getPropertyValue("--font-geist-mono").trim();
      if (f) mono = `${f}, ui-monospace, monospace`;
    };
    const resize = () => {
      const r = el.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };

    const draw = (t: number) => {
      const S = Math.min(w, 1300); // thang đo theo bề rộng (giới hạn để màn rất rộng không quá thưa)
      const cx = w / 2;
      const cy = h * 0.43;
      const mobile = w < 640;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(TILT);

      // vị trí hiện tại của từng agent trên quỹ đạo (toạ độ sau khi nghiêng) + độ sâu 0 (xa) → 1 (gần)
      const pos = AGENTS.map((ag) => {
        const o = ORBITS[ag.orbit];
        const R = o.r * S * (mobile ? 1.35 : 1);
        const th = ag.a + o.speed * t;
        const depth = (Math.sin(th) + 1) / 2;
        return { x: Math.cos(th) * R, y: Math.sin(th) * R * SQUASH, th, R, depth, s: 0.72 + 0.5 * depth };
      });

      // lõi sáng ở giữa, "thở" chậm
      const pulse = 0.5 + 0.5 * Math.sin(t * 1.3);
      const coreR = S * 0.055 * (1 + 0.08 * pulse);
      const core = ctx.createRadialGradient(0, 0, 0, 0, 0, coreR);
      core.addColorStop(0, hexA("#8b87f5", 0.5));
      core.addColorStop(0.35, hexA("#8b87f5", 0.16 + 0.06 * pulse));
      core.addColorStop(1, hexA("#8b87f5", 0));
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(0, 0, coreR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = hexA("#c7c5ff", 0.9);
      ctx.beginPath();
      ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // các vòng quỹ đạo
      ctx.setLineDash([3, 7]);
      ctx.lineWidth = 1;
      for (const o of ORBITS) {
        const R = o.r * S * (mobile ? 1.35 : 1);
        ctx.strokeStyle = `rgba(${ink}, 0.09)`;
        ctx.beginPath();
        ctx.ellipse(0, 0, R, R * SQUASH, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // vệt sáng phía sau mỗi agent (đi theo quỹ đạo)
      AGENTS.forEach((ag, i) => {
        const p = pos[i];
        const dir = Math.sign(ORBITS[ag.orbit].speed);
        const N = 14;
        for (let k = 0; k < N; k++) {
          const a0 = p.th - dir * (k / N) * 0.55;
          const a1 = p.th - dir * ((k + 1) / N) * 0.55;
          ctx.strokeStyle = hexA(ag.c, (1 - k / N) * 0.5 * (0.4 + 0.6 * p.depth));
          ctx.lineWidth = 2 * p.s;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a0) * p.R, Math.sin(a0) * p.R * SQUASH);
          ctx.lineTo(Math.cos(a1) * p.R, Math.sin(a1) * p.R * SQUASH);
          ctx.stroke();
        }
      });

      // tia chuyển việc: cung sáng từ agent gửi tới agent nhận, gói việc có nhãn chạy trên cung
      const arrivals = new Map<number, number>();
      const tm = ((t % PERIOD) + PERIOD) % PERIOD;
      FLOWS.forEach(([from, to, label], i) => {
        let dt = tm - i * STEP;
        if (dt < 0) dt += PERIOD;
        if (dt > TRAVEL + 0.6) return;
        if (dt > TRAVEL) {
          arrivals.set(to, dt - TRAVEL); // vừa tới: agent nhận lóe sáng
          return;
        }
        const a = pos[from];
        const b = pos[to];
        const k = dt / TRAVEL;
        const fade = Math.min(1, k * 6, (1 - k) * 6);
        const mx = (a.x + b.x) / 2;
        // vồng lên khỏi mặt phẳng, nhưng không cao quá mép trên khung (thanh menu)
        const my = Math.max((a.y + b.y) / 2 - Math.min(80, Math.max(36, Math.hypot(b.x - a.x, b.y - a.y) * 0.22)), -cy + 96);
        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, hexA(AGENTS[from].c, 0.55 * fade));
        grad.addColorStop(1, hexA(AGENTS[to].c, 0.55 * fade));
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx, my, b.x, b.y);
        ctx.stroke();
        const e = ease(k);
        const px = (1 - e) ** 2 * a.x + 2 * (1 - e) * e * mx + e * e * b.x;
        const py = (1 - e) ** 2 * a.y + 2 * (1 - e) * e * my + e * e * b.y;
        const c = AGENTS[from].c;
        ctx.shadowColor = c;
        ctx.shadowBlur = 14;
        ctx.fillStyle = hexA(c, fade);
        ctx.beginPath();
        ctx.arc(px, py, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.save();
        ctx.rotate(-TILT);
        const [lx, ly] = [px * Math.cos(TILT) - py * Math.sin(TILT), px * Math.sin(TILT) + py * Math.cos(TILT)];
        ctx.font = `500 ${mobile ? 10 : 12}px ${mono}`;
        ctx.textAlign = "center";
        ctx.fillStyle = hexA(c, 0.95 * fade);
        ctx.fillText(label, lx, ly - 10);
        ctx.restore();
      });

      // agent: xa vẽ trước, gần vẽ sau
      const order = AGENTS.map((_, i) => i).sort((i, j) => pos[i].depth - pos[j].depth);
      for (const i of order) {
        const ag = AGENTS[i];
        const p = pos[i];
        const alpha = 0.45 + 0.55 * p.depth;
        const glowR = 30 * p.s;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR);
        g.addColorStop(0, hexA(ag.c, 0.42 * alpha));
        g.addColorStop(1, hexA(ag.c, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
        ctx.fill();
        const hit = arrivals.get(i);
        if (hit !== undefined) {
          const q = hit / 0.6;
          ctx.strokeStyle = hexA(ag.c, (1 - q) * 0.8);
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, (8 + 26 * q) * p.s, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = hexA(ag.c, 0.25 * alpha);
        ctx.strokeStyle = hexA(ag.c, alpha);
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 9 * p.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = hexA(ag.c, alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.8 * p.s, 0, Math.PI * 2);
        ctx.fill();
        // nhãn vai trò, giữ thẳng (không nghiêng theo mặt phẳng)
        ctx.save();
        ctx.rotate(-TILT);
        const lx = p.x * Math.cos(TILT) - p.y * Math.sin(TILT);
        const ly = p.x * Math.sin(TILT) + p.y * Math.cos(TILT);
        ctx.font = `600 ${Math.round((mobile ? 9.5 : 11) * p.s)}px ${mono}`;
        ctx.textAlign = "center";
        if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "1.5px";
        ctx.fillStyle = hexA(ag.c, alpha);
        ctx.fillText(ag.role.toUpperCase(), lx, ly + 26 * p.s);
        if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "0px";
        ctx.restore();
      }
      ctx.restore();
    };

    readTheme();
    resize();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now() - 4000; // bắt đầu giữa chừng để vài gói việc đang bay ngay khi hiện
    let raf = 0;
    let visible = true;
    let frame = 0;
    const loop = (now: number) => {
      if (++frame % 60 === 0) readTheme(); // theo kịp khi người dùng đổi theme sáng/tối
      draw((now - start) / 1000);
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce || !visible) draw(4);
    });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      el.toggleAttribute("data-paused", !visible);
      if (visible && !was && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    const mo = new MutationObserver(() => {
      readTheme();
      if (reduce) draw(4);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div ref={wrap} aria-hidden className={`hero-stage pointer-events-none select-none overflow-hidden ${className ?? ""}`}>
      {/* làm mờ mép bằng mask trên chính canvas (không phủ lớp gradient màu lên nền, tránh sọc banding);
          đáy tan hẳn để chữ bên dưới sạch */}
      <canvas
        ref={cvs}
        className="absolute inset-0 [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,transparent_0%,#000_20%,#000_55%,transparent_88%),linear-gradient(to_right,transparent,#000_14%,#000_86%,transparent)]"
      />
    </div>
  );
}
