"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { Container, Reveal, buttonStyles } from "@/components/ui/primitives";
import { posts, routes, type Post } from "@/lib/site";
import { cn } from "@/lib/utils";

export function BlogPreview() {
  return (
    <section id="insights" className="py-24 sm:py-32">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-soft">Insights</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-heading text-fg sm:text-4xl">Góc nhìn kỹ thuật từ đội ngũ</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Kiến trúc, bảo mật và bài học triển khai thực tế — viết bởi các kỹ sư trực tiếp vận hành dự án.
            </p>
          </div>
          <Link href={routes.blog} className={cn(buttonStyles.secondary, "group")}>
            Xem tất cả bài viết
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08} className={cn("flex", i === 2 && "md:col-span-2 lg:col-span-1")}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-ink/[0.14]"
    >
      <div className="relative h-40 overflow-hidden border-b border-line">
        <PostVisual kind={post.visual} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs">
          <span className="rounded-full border border-line bg-ink/[0.03] px-2 py-0.5 font-mono uppercase tracking-wider text-accent-soft">
            {post.category}
          </span>
          <span className="flex items-center gap-1 text-subtle">
            <Clock className="size-3" /> {post.readTime}
          </span>
        </div>
        <h3 className="mt-4 text-balance text-lg font-semibold leading-snug tracking-[-0.015em] text-fg">
          <Link href={routes.post(post.slug)} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-6 text-xs text-subtle">
          <span>{post.date}</span>
          <span className="flex items-center gap-1 text-muted transition-colors group-hover:text-fg">
            Đọc bài <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

/** Minh họa bằng code cho từng chủ đề — không dùng ảnh stock. */
function PostVisual({ kind }: { kind: Post["visual"] }) {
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
      </svg>
    </div>
  );
}
