import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FeedCard } from "@/components/blog/FeedCard";
import { Container, Reveal } from "@/components/ui/primitives";
import { buttonStyles } from "@/components/ui/styles";
import { getFeedItems, pickDiverse } from "@/lib/feeds";
import { localizePath } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { routes } from "@/lib/site";
import { cn } from "@/lib/utils";
import { variantsByTopic } from "@/components/blog/TopicVisual";

const T = {
  en: {
    title: "What to read about AI today",
    sub: "New posts from OpenAI, Google, GitHub, OWASP and other trusted sources, updated every hour.",
    all: "See all posts",
  },
  vi: {
    title: "Đọc gì về AI hôm nay",
    sub: "Bài mới từ OpenAI, Google, GitHub, OWASP và các nguồn đáng tin khác, cập nhật mỗi giờ.",
    all: "Xem tất cả bài viết",
  },
};

/** Trang chủ: 3 bài AI mới nhất (mỗi mảng một bài nếu có), lấy từ bộ tổng hợp blog. */
export async function BlogPreview() {
  const lang = await getLang();
  const t = T[lang];
  const items = pickDiverse(await getFeedItems(), 3);
  if (items.length === 0) return null;

  return (
    <section id="insights" className="py-24 sm:py-32">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-soft">Blog</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-heading text-fg sm:text-4xl">{t.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {t.sub}
            </p>
          </div>
          <Link href={localizePath(lang, routes.blog)} className={cn(buttonStyles.secondary, "group")}>
            {t.all}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i, all) => (
            <Reveal key={it.id} delay={i * 0.08} className={cn("flex", i === 2 && "md:col-span-2 lg:col-span-1")}>
              <FeedCard item={it} variant={variantsByTopic(all)[i]} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
