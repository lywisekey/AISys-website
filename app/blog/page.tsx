import type { Metadata } from "next";
import { BlogFeed } from "@/components/blog/BlogFeed";
import { PageShell } from "@/components/PageShell";
import { FEED_SOURCES, getFeedItems } from "@/lib/feeds";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Bài mới về AI agent, phát triển phần mềm, bảo mật AI và SEO, tổng hợp mỗi giờ từ OpenAI, Google, Hugging Face, GitHub, OWASP và các nguồn uy tín khác.",
};

export default async function BlogPage() {
  const items = await getFeedItems();

  return (
    <PageShell
      eyebrow="Blog"
      title="Đọc gì về AI hôm nay"
      description="Chúng tôi gom bài mới từ những nguồn đáng tin, mỗi giờ một lần. Xếp theo bốn mảng AISys làm hằng ngày: agent, phần mềm, bảo mật và SEO."
      align="center"
    >
      <BlogFeed items={items} />

      <section className="mt-20 border-t border-line pt-8">
        <p className="text-sm font-medium text-fg">Nguồn đang theo dõi</p>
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
          Bài viết thuộc bản quyền của tác giả và trang gốc. AISys chỉ hiển thị tiêu đề, đoạn trích ngắn và đường dẫn tới bài gốc, cập nhật tự
          động mỗi giờ.
        </p>
      </section>
    </PageShell>
  );
}
