import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { SiteFooter } from "@/components/FooterCTA";
import { formatFeedDate } from "@/components/blog/date";
import { TopicChip } from "@/components/blog/FeedCard";
import { PostToc, PostTocMobile, type TocItem } from "@/components/blog/PostToc";
import { PostVisual } from "@/components/blog/TopicVisual";
import { BookingLink, Container } from "@/components/ui/primitives";
import { buttonStyles } from "@/components/ui/styles";
import { alternatesFor, localizePath, ogLocale, type Locale } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { getCompany } from "@/lib/content";
import { breadcrumbJsonLd, crumbNames, orgRef, personId, personJsonLd } from "@/lib/jsonld";
import { getPost, getPosts, postDate, readingMinutes, type Post } from "@/lib/posts";
import { getProduct, routes, siteConfig } from "@/lib/site";

/** Cache Components cần ít nhất một param; khi chưa có bài nào thì dùng placeholder (trang sẽ 404). */
export function generateStaticParams() {
  const posts = getPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "__none__" }];
}

const T = {
  en: {
    back: "All posts",
    draft: "Draft: only visible in local preview. Not published on aisys.vn yet.",
    min: (n: number) => `${n} min read`,
    basedOn: "Based on",
    take: "What it means for your business",
    takeBy: "AISys's view",
    source: "Source",
    sourceNote:
      "This article is AISys's own summary and commentary. The original article and its images belong to their authors; read it for the full details.",
    readOriginal: "Read the original",
    related: "Related solution",
    learn: (name: string) => `Explore ${name}`,
    contact: "Talk to an engineer",
    more: "More from the blog",
    by: "By",
    onPage: "On this page",
    overview: "Overview",
    copy: "Copy link",
    copied: "Link copied",
  },
  vi: {
    back: "Tất cả bài viết",
    draft: "Bản nháp: chỉ hiện khi xem thử trên máy. Chưa đăng trên aisys.vn.",
    min: (n: number) => `${n} phút đọc`,
    basedOn: "Dựa trên",
    take: "Ý nghĩa với doanh nghiệp",
    takeBy: "Góc nhìn AISys",
    source: "Nguồn",
    sourceNote:
      "Bài viết này là phần tóm tắt và nhận định riêng của AISys. Bài gốc và hình ảnh thuộc về tác giả; đọc bài gốc để xem đầy đủ chi tiết.",
    readOriginal: "Đọc bài gốc",
    related: "Giải pháp liên quan",
    learn: (name: string) => `Xem giải pháp ${name}`,
    contact: "Trao đổi với kỹ sư",
    more: "Bài viết khác",
    by: "Tác giả",
    onPage: "Trong bài này",
    overview: "Tổng quan",
    copy: "Sao chép liên kết",
    copied: "Đã sao chép",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lang = await getLang();
  const post = getPost(slug);
  // gọi notFound() ở metadata để trả đúng HTTP 404 thay vì 200 + giao diện 404
  if (!post) notFound();
  const b = post[lang];
  return {
    title: { absolute: `${b.metaTitle?.trim() || b.title} | ${siteConfig.name}` },
    description: b.description,
    alternates: alternatesFor(lang, routes.post(slug)),
    // openGraph của trang ghi đè của layout nên phải khai báo lại siteName; ảnh lấy từ opengraph-image.tsx cùng thư mục.
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      title: b.title,
      description: b.description,
      locale: ogLocale[lang],
      publishedTime: postDate(post),
      modifiedTime: post.updatedAt ?? postDate(post),
      ...(post.author ? { authors: [post.author] } : {}),
    },
    robots: post.status === "draft" ? { index: false, follow: false } : undefined,
  };
}

function articleJsonLd(post: Post, lang: Locale) {
  const b = post[lang];
  const member = post.author ? getCompany(lang).team.find((m) => m.name === post.author) : undefined;
  const url = `${siteConfig.url}${localizePath(lang, routes.post(post.slug))}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: b.title,
    description: b.description,
    url,
    mainEntityOfPage: url,
    inLanguage: lang === "vi" ? "vi-VN" : "en",
    datePublished: postDate(post),
    dateModified: post.updatedAt ?? postDate(post),
    // cùng URL với og:image (app/[lang]/blog/[slug]/opengraph-image.tsx)
    image: `${siteConfig.url}${localizePath(lang, routes.post(post.slug))}/opengraph-image/og`,
    author: member ? personJsonLd(lang, member) : orgRef(),
    publisher: { ...orgRef(), logo: `${siteConfig.url}/apple-icon.png` },
    isBasedOn: {
      "@type": "CreativeWork",
      name: post.source.title,
      url: post.source.url,
      ...(post.source.author ? { author: post.source.author } : {}),
      publisher: post.source.name,
      datePublished: post.source.date,
    },
  };
}

/** id cho tiêu đề mục: bỏ dấu tiếng Việt, "đ" → "d", nối bằng "-"; trùng thì thêm số. */
function headingIds(headings: string[]) {
  const used = new Set<string>(["overview", "takeaway", "source"]);
  return headings.map((h, i) => {
    const base =
      h
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[đĐ]/g, "d")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 60) || `section-${i + 1}`;
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return id;
  });
}

/** Tiêu đề được nhảy tới từ mục lục: chừa chỗ cho thanh menu dính (h-16), trên mobile cộng thêm thanh mục lục */
const anchor = "scroll-mt-36 lg:scroll-mt-24";

/**
 * Đọc `params` ngay ở page, không bọc <Suspense>: mọi slug đều có trong generateStaticParams nên trang dựng tĩnh trọn vẹn,
 * và <main> nằm thẳng trong HTML thay vì trong <div hidden> chờ JavaScript (audit F2). Slug lạ → notFound().
 * `instant = false`: cả trang phụ thuộc slug nên không có App Shell dùng chung đáng giữ (trước đây chỉ là một khung trống);
 * điều hướng tới trang chờ bản dựng tĩnh của đúng URL thay vì hiện khung trống (Next: instant-shell-url-data).
 */
export const instant = false;

export default async function PostPage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { slug } = await params;
  const lang = await getLang();
  const post = getPost(slug);
  if (!post) notFound();

  const t = T[lang];
  const b = post[lang];
  const product = getProduct(post.topic);
  const href = (p: string) => localizePath(lang, p);
  // Bài cùng chủ đề trước, rồi tới bài mới nhất: tăng liên kết nội bộ giữa các bài.
  const others = getPosts()
    .filter((p) => p.slug !== post.slug)
    .sort((a, c) => Number(c.topic === post.topic) - Number(a.topic === post.topic))
    .slice(0, 5);
  const ids = headingIds(b.sections.map((s) => s.heading));
  const toc: TocItem[] = [
    { id: "overview", label: t.overview },
    ...b.sections.map((s, i) => ({ id: ids[i], label: s.heading })),
    { id: "takeaway", label: t.take },
    { id: "source", label: t.source },
  ];
  const crumbs = [
    { name: crumbNames.blog[lang], path: routes.blog },
    { name: b.title, path: routes.post(post.slug) },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(post, lang)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(lang, crumbs)) }} />
      <main>
        <Container className="py-24 sm:py-32">
          {/* lg+: cột bài viết + cột "Trong bài này" 248px dính theo khi cuộn; dưới lg ẩn mục lục */}
          <div className="mx-auto max-w-3xl lg:grid lg:max-w-[1068px] lg:grid-cols-[minmax(0,1fr)_248px] lg:items-start lg:gap-20">
            <div className="min-w-0 max-w-3xl">
              <Link href={href(routes.posts)} className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
                <ArrowLeft className="size-4" /> {t.back}
              </Link>

              {post.status === "draft" && (
                <p className="mt-6 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-sm text-amber-600 dark:text-amber-300">
                  {t.draft}
                </p>
              )}

              <header id="overview" className={`mt-10 ${anchor}`}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-subtle">
                  <TopicChip topic={post.topic} />
                  <time dateTime={postDate(post)}>{formatFeedDate(postDate(post), lang)}</time>
                  {post.author && (
                    <>
                      <span aria-hidden>·</span>
                      <span>
                        {t.by}{" "}
                        <Link href={`${href(routes.about)}#${personId(post.author).split("#")[1]}`} className="text-fg underline-offset-4 hover:underline">
                          {post.author}
                        </Link>
                      </span>
                    </>
                  )}
                  <span aria-hidden>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3.5" /> {t.min(readingMinutes(post, lang))}
                  </span>
                </div>
                <h1 className="mt-5 text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-fg sm:text-5xl">{b.title}</h1>
                <p className="mt-5 text-sm text-muted">
                  {t.basedOn}{" "}
                  <a href={post.source.url} target="_blank" rel="noopener noreferrer" className="text-fg underline-offset-4 hover:underline">
                    {post.source.name}
                  </a>
                  {post.source.author ? ` · ${post.source.author}` : ""}
                </p>
              </header>

              <div className="relative mt-10 h-48 overflow-hidden rounded-2xl border border-line sm:h-64">
                <PostVisual slug={post.slug} topic={post.topic} />
              </div>

              {/* mobile: thanh mục lục dính dưới thanh menu (z dưới menu để menu mobile vẫn phủ lên) */}
              <div className="sticky top-[72px] z-40 mt-8 lg:hidden">
                <PostTocMobile items={toc} title={t.onPage} />
              </div>

              <article className="mt-10 text-[17px] lg:mt-12 leading-[1.75] text-muted">
                <p className="text-lg leading-relaxed text-fg sm:text-xl">{b.intro}</p>

                {b.sections.map((s, i) => (
                  <section key={s.heading} id={ids[i]} className={`mt-12 ${anchor}`}>
                    <h2 className="text-balance text-2xl font-semibold tracking-[-0.02em] text-fg">{s.heading}</h2>
                    {s.body.map((para, i) => (
                      <p key={i} className="mt-4">
                        {para}
                      </p>
                    ))}
                  </section>
                ))}

                <section id="takeaway" className={`mt-14 ${anchor} rounded-2xl border border-accent/30 bg-accent/[0.05] p-6 sm:p-8`}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-soft">{t.takeBy}</p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-fg">{t.take}</h2>
                  {b.takeaway.map((para, i) => (
                    <p key={i} className="mt-4">
                      {para}
                    </p>
                  ))}
                </section>
              </article>

              {/* nguồn: ghi rõ tác giả, link sang bài gốc */}
              <aside id="source" className={`mt-10 ${anchor} rounded-2xl border border-line bg-surface p-6`}>
                <p className="text-xs font-medium uppercase tracking-wider text-subtle">{t.source}</p>
                <p className="mt-3 font-medium text-fg">{post.source.title}</p>
                <p className="mt-1 text-sm text-muted">
                  {post.source.name}
                  {post.source.author ? ` · ${post.source.author}` : ""} · {formatFeedDate(post.source.date, lang)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-subtle">{t.sourceNote}</p>
                <a
                  href={post.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${buttonStyles.secondary} group mt-5`}
                >
                  {t.readOriginal}
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </aside>

              {product && (
                <aside className="mt-6 flex flex-col gap-5 rounded-2xl border border-line p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-subtle">{t.related}</p>
                    <p className="mt-2 flex items-center gap-2 font-medium text-fg">
                      <span className="size-2 rounded-full" style={{ backgroundColor: product.tint }} />
                      {product.name}
                    </p>
                    <p className="mt-1 max-w-md text-sm text-muted">{product.short[lang]}</p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Link href={href(product.href)} className={buttonStyles.secondary}>
                      {t.learn(product.name)}
                    </Link>
                    <BookingLink topic={product.name} className={`${buttonStyles.primary} group`}>
                      {t.contact} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </BookingLink>
                  </div>
                </aside>
              )}
            </div>

            <aside aria-label={t.onPage} className="sticky top-24 hidden lg:block">
              <PostToc
                items={toc}
                title={t.onPage}
                copyLabel={t.copy}
                copiedLabel={t.copied}
                backLabel={t.back}
                backHref={href(routes.posts)}
              />
            </aside>
          </div>

          <div className="mx-auto max-w-3xl lg:max-w-[1068px]">
            <div className="max-w-3xl">
              {others.length > 0 && (
                <section className="mt-20 border-t border-line pt-10">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="text-lg font-semibold text-fg">{t.more}</h2>
                    <Link href={href(routes.posts)} className="text-sm text-muted hover:text-fg hover:underline hover:underline-offset-4">
                      {t.back}
                    </Link>
                  </div>
                  <ul className="mt-4 divide-y divide-line">
                    {others.map((p) => (
                      <li key={p.slug}>
                        <Link href={href(routes.post(p.slug))} className="group flex items-start justify-between gap-4 py-4">
                          <span>
                            <span className="block font-medium text-fg group-hover:underline group-hover:underline-offset-4">{p[lang].title}</span>
                            <span className="mt-1 block text-xs text-subtle">
                              {formatFeedDate(postDate(p), lang)} · {getProduct(p.topic)?.name}
                            </span>
                          </span>
                          <ArrowRight className="mt-1 size-4 shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-fg" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
