import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatFeedDate } from "@/components/blog/date";
import { TopicChip } from "@/components/blog/FeedCard";
import { PostVisual } from "@/components/blog/TopicVisual";
import { localizePath, type Locale } from "@/lib/i18n";
import { postDate, readingMinutes, type Post } from "@/lib/posts";
import { routes } from "@/lib/site";

/** Lưới bài viết của AISys (trang nội bộ, không mở tab mới). */
export function PostGrid({ posts, lang }: { posts: Post[]; lang: Locale }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {posts.map((p) => {
        const b = p[lang];
        return (
          <li key={p.slug}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-line-strong">
              <div className="relative h-36 overflow-hidden border-b border-line">
                <PostVisual slug={p.slug} topic={p.topic} />
                {p.status === "draft" && (
                  <span className="absolute left-3 top-3 rounded-full bg-amber-500 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-black">
                    draft
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-subtle">
                  <TopicChip topic={p.topic} />
                  <time dateTime={postDate(p)}>{formatFeedDate(postDate(p), lang)}</time>
                </div>
                <h3 className="mt-4 text-balance text-lg font-semibold leading-snug tracking-[-0.015em] text-fg">
                  <Link href={localizePath(lang, routes.post(p.slug))} className="after:absolute after:inset-0">
                    {b.title}
                  </Link>
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{b.description}</p>
                <p className="mt-auto flex items-center justify-between pt-5 text-xs text-subtle">
                  <span>
                    {lang === "vi" ? "Dựa trên" : "Based on"} {p.source.name} · {readingMinutes(p, lang)} {lang === "vi" ? "phút" : "min"}
                  </span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:text-fg" />
                </p>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
