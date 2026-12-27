import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogFeed } from "@/components/blog/BlogFeed";
import { PostGrid } from "@/components/blog/PostGrid";
import { PageShell } from "@/components/PageShell";
import { FEED_SOURCES, getFeedItems } from "@/lib/feeds";
import { alternatesFor, localizePath } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { crumbNames } from "@/lib/jsonld";
import { getPosts } from "@/lib/posts";
import { pageMeta } from "@/lib/seo";
import { routes } from "@/lib/site";

const T = {
  en: {
    title: "What to read about AI today",
    description:
      "Our own take on the AI news that matters for businesses, plus a reading list from sources we trust, sorted into the four areas AISys works in every day: agents, software, security and SEO.",
    ours: "From the AISys team",
    oursNote: "We read the important posts and explain what they mean for your business. Each article links to the original.",
    all: "All posts",
    reading: "Reading list",
    readingNote: "New posts from sources we follow, updated every hour. Links open the original site.",
    sources: "Sources we follow",
    note: "Posts belong to their authors and original sites. AISys only shows the title, a short excerpt and a link to the original, updated automatically every hour.",
  },
  vi: {
    title: "Đọc gì về AI hôm nay",
    description:
      "Nhận định của AISys về những tin AI đáng chú ý với doanh nghiệp, kèm danh sách bài đọc từ các nguồn đáng tin. Xếp theo bốn mảng AISys làm hằng ngày: agent, phần mềm, bảo mật và SEO.",
    ours: "Bài viết từ AISys",
    oursNote: "Chúng tôi đọc những bài quan trọng và giải thích chúng có ý nghĩa gì với doanh nghiệp. Mỗi bài đều dẫn link tới bài gốc.",
    all: "Tất cả bài viết",
    reading: "Danh sách bài đọc",
    readingNote: "Bài mới từ các nguồn chúng tôi theo dõi, cập nhật mỗi giờ. Link mở trang gốc.",
    sources: "Nguồn đang theo dõi",
    note: "Bài viết thuộc bản quyền của tác giả và trang gốc. AISys chỉ hiển thị tiêu đề, đoạn trích ngắn và đường dẫn tới bài gốc, cập nhật tự động mỗi giờ.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: { absolute: pageMeta.blog.title[lang] }, description: pageMeta.blog.description[lang], alternates: alternatesFor(lang, routes.blog) };
}

export default async function BlogPage() {
  const lang = await getLang();
  const t = T[lang];
  const items = await getFeedItems();
  const allPosts = getPosts();
  const posts = allPosts.slice(0, 6);

  return (
    <PageShell
      eyebrow="Blog"
      title={t.title}
      description={t.description}
      align="center"
      crumbs={[{ name: crumbNames.blog[lang], path: routes.blog }]}
    >
      {posts.length > 0 && (
        <section className="mb-20">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-fg">{t.ours}</h2>
              <p className="mt-2 text-sm text-muted">{t.oursNote}</p>
            </div>
            <Link href={localizePath(lang, routes.posts)} className="group inline-flex shrink-0 items-center gap-1.5 text-sm text-muted hover:text-fg">
              {t.all} <span className="font-mono text-xs text-subtle">{allPosts.length}</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <PostGrid posts={posts} lang={lang} />
        </section>
      )}

      {posts.length > 0 && (
        <div className="mb-6 max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-fg">{t.reading}</h2>
          <p className="mt-2 text-sm text-muted">{t.readingNote}</p>
        </div>
      )}
      <BlogFeed items={items} />

      <section className="mt-20 border-t border-line pt-8">
        <p className="text-sm font-medium text-fg">{t.sources}</p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {FEED_SOURCES.map((s) => (
            <li key={s.id}>
              <a href={s.site} target="_blank" rel="noopener noreferrer" className="hover:text-fg hover:underline hover:underline-offset-4">
                {s.name}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs leading-relaxed text-subtle">
          {t.note}
        </p>
      </section>
    </PageShell>
  );
}
