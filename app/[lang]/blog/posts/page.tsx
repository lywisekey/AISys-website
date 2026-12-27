import type { Metadata } from "next";
import { PostArchive } from "@/components/blog/PostArchive";
import { PostCard } from "@/components/blog/PostGrid";
import { variantsByTopic } from "@/components/blog/TopicVisual";
import { PageShell } from "@/components/PageShell";
import { alternatesFor } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { crumbNames } from "@/lib/jsonld";
import { getPosts } from "@/lib/posts";
import { getProduct, routes } from "@/lib/site";

const T = {
  en: {
    crumb: "All posts",
    eyebrow: "Blog",
    title: "All posts from the AISys team",
    description:
      "Our summaries of the AI news that matters for businesses, with what each one means in practice. Every post credits and links to the original article.",
    meta: "AISys Blog: All Posts on AI Agents, Security and SEO | AISys",
    metaDesc: "Every AISys post on AI agents, software development, AI security and SEO: a plain summary of the news plus our view, with a link to the original.",
  },
  vi: {
    crumb: "Tất cả bài viết",
    eyebrow: "Blog",
    title: "Tất cả bài viết của AISys",
    description:
      "Tóm tắt những tin AI đáng chú ý với doanh nghiệp, kèm nhận định thực tế của AISys. Mỗi bài đều ghi nguồn và dẫn link tới bài gốc.",
    meta: "Blog AISys: Tất cả bài về AI Agent, Bảo mật AI và SEO | AISys",
    metaDesc: "Toàn bộ bài viết của AISys về AI agent, phát triển phần mềm, bảo mật AI và SEO: tóm tắt dễ hiểu kèm nhận định, có link tới bài gốc.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const t = T[lang];
  return { title: { absolute: t.meta }, description: t.metaDesc, alternates: alternatesFor(lang, routes.posts) };
}

export default async function PostsPage() {
  const lang = await getLang();
  const t = T[lang];
  const posts = getPosts();
  const variants = variantsByTopic(posts);

  return (
    <PageShell
      eyebrow={t.eyebrow}
      title={t.title}
      description={t.description}
      crumbs={[
        { name: crumbNames.blog[lang], path: routes.blog },
        { name: t.crumb, path: routes.posts },
      ]}
    >
      <PostArchive
        items={posts.map((p, i) => ({
          slug: p.slug,
          topic: p.topic,
          text: [p.en.title, p.vi.title, p[lang].description, p.source.name, p.source.title, getProduct(p.topic)?.name].join(" "),
          card: <PostCard post={p} lang={lang} variant={variants[i]} />,
        }))}
      />
    </PageShell>
  );
}
