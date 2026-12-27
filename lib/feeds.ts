import "server-only";
import { XMLParser } from "fast-xml-parser";
import { cacheLife, cacheTag } from "next/cache";
import type { ProductSlug } from "@/lib/site";

/**
 * Tổng hợp bài viết về AI từ RSS/Atom của các nguồn uy tín.
 * Chỉ lấy tiêu đề + đoạn trích ngắn + link về bài gốc. Bản quyền thuộc tác giả.
 * Kết quả được cache và làm mới mỗi giờ (`use cache` + cacheLife("hours")),
 * và được làm mới chủ động mỗi sáng bởi cron /api/cron/feeds.
 */

export const FEEDS_TAG = "feeds";

export type FeedSource = {
  id: string;
  name: string;
  site: string;
  feed: string;
  /** chủ đề mặc định khi bài không khớp từ khoá nào */
  topic: ProductSlug;
  /** nguồn không chuyên AI: chỉ giữ bài có nhắc tới AI */
  requireAI?: boolean;
};

export type FeedItem = {
  id: string;
  title: string;
  url: string;
  excerpt: string;
  date: string; // ISO
  dateLabel: string; // dd/mm/yyyy theo giờ Việt Nam
  source: string;
  sourceId: string;
  topic: ProductSlug;
};

export const FEED_SOURCES: FeedSource[] = [
  { id: "openai", name: "OpenAI", site: "https://openai.com/news/", feed: "https://openai.com/news/rss.xml", topic: "ai-agents" },
  { id: "google-ai", name: "Google AI", site: "https://blog.google/technology/ai/", feed: "https://blog.google/technology/ai/rss/", topic: "ai-agents" },
  { id: "huggingface", name: "Hugging Face", site: "https://huggingface.co/blog", feed: "https://huggingface.co/blog/feed.xml", topic: "ai-agents" },
  { id: "aws-ml", name: "AWS Machine Learning", site: "https://aws.amazon.com/blogs/machine-learning/", feed: "https://aws.amazon.com/blogs/machine-learning/feed/", topic: "ai-agents" },
  { id: "latent-space", name: "Latent Space", site: "https://www.latent.space/", feed: "https://www.latent.space/feed", topic: "ai-agents" },
  { id: "simonw", name: "Simon Willison", site: "https://simonwillison.net/", feed: "https://simonwillison.net/atom/entries/", topic: "software-factory", requireAI: true },
  { id: "github", name: "GitHub Blog", site: "https://github.blog/ai-and-ml/", feed: "https://github.blog/ai-and-ml/feed/", topic: "software-factory" },
  { id: "cloudflare", name: "Cloudflare", site: "https://blog.cloudflare.com/tag/ai/", feed: "https://blog.cloudflare.com/tag/ai/rss/", topic: "software-factory" },
  { id: "owasp-genai", name: "OWASP GenAI", site: "https://genai.owasp.org/", feed: "https://genai.owasp.org/feed/", topic: "ai-security" },
  { id: "ms-security", name: "Microsoft Security", site: "https://www.microsoft.com/en-us/security/blog/", feed: "https://www.microsoft.com/en-us/security/blog/feed/", topic: "ai-security", requireAI: true },
  { id: "portswigger", name: "PortSwigger Research", site: "https://portswigger.net/research", feed: "https://portswigger.net/research/rss", topic: "ai-security", requireAI: true },
  { id: "google-search", name: "Google Search Central", site: "https://developers.google.com/search/blog", feed: "https://developers.google.com/search/blog/feed.xml", topic: "ai-seo" },
];

const PER_SOURCE = 20;
const MAX_ITEMS = 200;
const MAX_AGE_DAYS = 120;

const AI_RE = /\b(AI|LLMs?|GPT[-\w]*|genAI|generative|machine learning|ML|agents?|agentic|copilot|gemini|claude|codex|model context protocol|MCP|prompt|RAG|embedding|transformer|neural)\b/i;

/** Thứ tự ưu tiên: bảo mật → SEO → phần mềm → agent. */
const TOPIC_RULES: [ProductSlug, RegExp][] = [
  ["ai-security", /\b(security|secure|vulnerab\w*|attack\w*|prompt injection|jailbreak\w*|exploit\w*|threat\w*|red[- ]team\w*|malware|phishing|CVE|guardrail\w*|abuse)\b/i],
  ["ai-seo", /\b(SEO|search console|google search|search results|ranking|crawl\w*|indexing|AI overviews?|AI mode|structured data|sitemap)\b/i],
  ["software-factory", /\b(cod(e|ing)|developers?|programming|software|devops|github|pull requests?|IDE|SDK|APIs?|deploy\w*|kubernetes|open[- ]source|codex|copilot)\b/i],
  ["ai-agents", /\b(agents?|agentic|automation|workflows?|assistants?|MCP|RAG|retrieval|tool use|enterprise)\b/i],
];

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@",
  textNodeName: "#text",
  htmlEntities: true,
  processEntities: true,
});

const DATE_FMT = new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });

type Node = Record<string, unknown> | string | number | undefined;

function text(n: unknown): string {
  if (n == null) return "";
  if (typeof n === "string" || typeof n === "number") return String(n);
  if (Array.isArray(n)) return text(n[0]);
  if (typeof n === "object") return text((n as Record<string, unknown>)["#text"]);
  return "";
}

function link(n: unknown): string {
  if (typeof n === "string") return n;
  if (Array.isArray(n)) {
    const alt = n.find((l) => typeof l === "object" && l && ((l as Record<string, string>)["@rel"] ?? "alternate") === "alternate");
    return link(alt ?? n[0]);
  }
  if (n && typeof n === "object") return (n as Record<string, string>)["@href"] ?? text(n);
  return "";
}

const decode = (s: string) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)));

function plain(html: string, max: number) {
  const s = decode(html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 20)).replace(/[,.;:\s]+$/, "")}…`;
}

function classify(source: FeedSource, haystack: string): ProductSlug {
  for (const [topic, re] of TOPIC_RULES) if (re.test(haystack)) return topic;
  return source.topic;
}

function parseFeed(xml: string, source: FeedSource, cutoff: number): FeedItem[] {
  const doc = parser.parse(xml) as Record<string, Record<string, Node>>;
  const rssItems = (doc.rss?.channel as Record<string, unknown> | undefined)?.item;
  const atomItems = doc.feed?.entry;
  const raw = ([] as Record<string, unknown>[]).concat((rssItems ?? atomItems ?? []) as Record<string, unknown>[]);

  const items: FeedItem[] = [];
  for (const it of raw.slice(0, 60)) {
    const title = plain(text(it.title), 180);
    const url = link(it.link).trim() || text(it.guid);
    const when = text(it.pubDate ?? it.published ?? it.updated ?? it["dc:date"]);
    const t = Date.parse(when);
    if (!title || !/^https?:\/\//.test(url) || Number.isNaN(t) || t < cutoff) continue;

    const body = text(it.description ?? it.summary ?? it["content:encoded"] ?? it.content);
    const excerpt = plain(body, 220);
    const haystack = `${title} ${excerpt}`;
    if (source.requireAI && !AI_RE.test(haystack)) continue;

    const date = new Date(t);
    items.push({
      id: `${source.id}:${url}`,
      title,
      url,
      excerpt,
      date: date.toISOString(),
      dateLabel: DATE_FMT.format(date),
      source: source.name,
      sourceId: source.id,
      topic: classify(source, haystack),
    });
    if (items.length >= PER_SOURCE) break;
  }
  return items;
}

async function fetchSource(source: FeedSource, cutoff: number): Promise<FeedItem[]> {
  const res = await fetch(source.feed, {
    headers: { "User-Agent": "AISys-FeedReader/1.0 (+https://aisys.vn/blog)", Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml" },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`${source.id}: HTTP ${res.status}`);
  return parseFeed(await res.text(), source, cutoff);
}

/** Bài mới nhất từ mọi nguồn, đã lọc & phân loại. Nguồn lỗi bị bỏ qua, không làm hỏng trang. */
export async function getFeedItems(): Promise<FeedItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(FEEDS_TAG);

  const cutoff = Date.now() - MAX_AGE_DAYS * 86_400_000;
  const results = await Promise.allSettled(FEED_SOURCES.map((s) => fetchSource(s, cutoff)));

  const seen = new Set<string>();
  const items: FeedItem[] = [];
  results.forEach((r, i) => {
    if (r.status === "rejected") {
      console.warn("feeds:", FEED_SOURCES[i].id, r.reason instanceof Error ? r.reason.message : r.reason);
      return;
    }
    for (const it of r.value) {
      const key = it.url.replace(/[?#].*$/, "").replace(/\/$/, "");
      if (seen.has(key)) continue;
      seen.add(key);
      items.push(it);
    }
  });

  return items.sort((a, b) => b.date.localeCompare(a.date)).slice(0, MAX_ITEMS);
}

/** Lấy tối đa `n` bài mới nhất, ưu tiên mỗi chủ đề một bài để đa dạng. */
export function pickDiverse<T extends { topic: ProductSlug }>(items: T[], n: number): T[] {
  const out: T[] = [];
  const topics = new Set<ProductSlug>();
  for (const it of items) {
    if (out.length >= n) break;
    if (!topics.has(it.topic)) {
      topics.add(it.topic);
      out.push(it);
    }
  }
  for (const it of items) {
    if (out.length >= n) break;
    if (!out.includes(it)) out.push(it);
  }
  return out;
}
