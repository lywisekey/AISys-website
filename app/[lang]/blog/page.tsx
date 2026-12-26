import type { Metadata } from "next";
import { BlogFeed } from "@/components/blog/BlogFeed";
import { PageShell } from "@/components/PageShell";
import { FEED_SOURCES, getFeedItems } from "@/lib/feeds";
import { alternatesFor } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { pageTitles } from "@/lib/seo";
import { routes } from "@/lib/site";

const T = {
  en: {
    metaDesc:
      "Fresh posts on AI agents, software development, AI security and SEO, collected hourly from OpenAI, Google, Hugging Face, GitHub, OWASP and other trusted sources.",
    title: "What to read about AI today",
    description:
      "We collect new posts from sources we trust, once an hour, and sort them into the four areas AISys works in every day: agents, software, security and SEO.",
    sources: "Sources we follow",
    note: "Posts belong to their authors and original sites. AISys only shows the title, a short excerpt and a link to the original, updated automatically every hour.",
  },
  vi: {
    metaDesc:
      "Bài mới về AI agent, phát triển phần mềm, bảo mật AI và SEO, tổng hợp mỗi giờ từ OpenAI, Google, Hugging Face, GitHub, OWASP và các nguồn uy tín khác.",
    title: "Đọc gì về AI hôm nay",
    description:
      "Chúng tôi gom bài mới từ những nguồn đáng tin, mỗi giờ một lần. Xếp theo bốn mảng AISys làm hằng ngày: agent, phần mềm, bảo mật và SEO.",
    sources: "Nguồn đang theo dõi",
    note: "Bài viết thuộc bản quyền của tác giả và trang gốc. AISys chỉ hiển thị tiêu đề, đoạn trích ngắn và đường dẫn tới bài gốc, cập nhật tự động mỗi giờ.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: pageTitles.blog[lang], description: T[lang].metaDesc, alternates: alternatesFor(lang, routes.blog) };
}

export default async function BlogPage() {
  const lang = await getLang();
  const t = T[lang];
  const items = await getFeedItems();

  return (
    <PageShell
      eyebrow="Blog"
      title={t.title}
      description={t.description}
      align="center"
    >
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
