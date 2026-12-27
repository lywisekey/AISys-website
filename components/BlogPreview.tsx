import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PostCard } from "@/components/blog/PostGrid";
import { variantsByTopic } from "@/components/blog/TopicVisual";
import { Container, Reveal } from "@/components/ui/primitives";
import { buttonStyles } from "@/components/ui/styles";
import { localizePath } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { pickDiverse } from "@/lib/feeds";
import { getPosts } from "@/lib/posts";
import { routes } from "@/lib/site";
import { cn } from "@/lib/utils";

const T = {
  en: {
    title: "What to read about AI today",
    sub: "Our take on the AI news that matters for businesses: what happened, what it means in practice, and a link to the original.",
    all: "See all posts",
  },
  vi: {
    title: "Đọc gì về AI hôm nay",
    sub: "Nhận định của AISys về những tin AI đáng chú ý với doanh nghiệp: chuyện gì xảy ra, ý nghĩa thực tế, kèm link bài gốc.",
    all: "Xem tất cả bài viết",
  },
};

/** Trang chủ: 3 bài mới nhất của AISys, cùng kiểu thẻ với mục "Bài viết từ AISys" ở trang blog. */
export async function BlogPreview() {
  const lang = await getLang();
  const t = T[lang];
  const posts = pickDiverse(getPosts(), 3);
  if (posts.length === 0) return null;
  const variants = variantsByTopic(posts);

  return (
    <section id="insights" className="py-24 sm:py-32">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-soft">Blog</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-heading text-fg sm:text-4xl">{t.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{t.sub}</p>
          </div>
          <Link href={localizePath(lang, routes.posts)} className={cn(buttonStyles.secondary, "group")}>
            {t.all}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08} className={cn("flex", i === 2 && "md:col-span-2 xl:col-span-1")}>
              <div className="w-full">
                <PostCard post={p} lang={lang} variant={variants[i]} />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
