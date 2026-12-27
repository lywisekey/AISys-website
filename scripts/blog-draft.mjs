#!/usr/bin/env node
/**
 * Viết NHÁP một bài blog AISys (song ngữ EN/VI) từ một bài gốc.
 *
 *   npm run blog:draft -- <url-bài-gốc> [--topic ai-agents|software-factory|ai-security|ai-seo]
 *
 * - Tải bài gốc, lấy phần chữ, gửi cho Claude để viết TÓM TẮT + NHẬN ĐỊNH bằng lời của AISys
 *   (không chép nguyên văn, không lấy ảnh). Kết quả lưu ở content/blog/<slug>.json với status "draft".
 * - Bản nháp chỉ hiện khi chạy `npm run dev` (http://localhost:3000/blog/<slug>).
 * - Duyệt xong: đổi "status" thành "published", điền "publishedAt": "YYYY-MM-DD", commit và push.
 *
 * Cần ANTHROPIC_API_KEY (hoặc đã `ant auth login`).
 */
import fs from "node:fs";
import path from "node:path";
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";

const TOPICS = ["ai-agents", "software-factory", "ai-security", "ai-seo"];
const OUT_DIR = path.join(process.cwd(), "content", "blog");

const args = process.argv.slice(2);
const url = args.find((a) => /^https?:\/\//.test(a));
const topicArg = args.includes("--topic") ? args[args.indexOf("--topic") + 1] : undefined;
if (!url || (topicArg && !TOPICS.includes(topicArg))) {
  console.error("Usage: npm run blog:draft -- <article-url> [--topic " + TOPICS.join("|") + "]");
  process.exit(1);
}

// ---------- 1. Tải bài gốc ----------
const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;|&#8217;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
const meta = (html, key) =>
  decode(
    html.match(new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]+content=["']([^"']*)`, "i"))?.[1] ??
      html.match(new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+(?:property|name)=["']${key}["']`, "i"))?.[1] ??
      "",
  ).trim();

const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; AISysBlogDraft/1.0)" }, signal: AbortSignal.timeout(20000) });
if (!res.ok) {
  console.error(`Could not fetch the article: HTTP ${res.status}`);
  process.exit(1);
}
const html = await res.text();
const body = (html.match(/<article[\s\S]*?<\/article>/i) ?? html.match(/<main[\s\S]*?<\/main>/i) ?? [html])[0];
const text = decode(
  body
    .replace(/<(script|style|noscript|svg|nav|footer|header|form)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/(p|h[1-6]|li|tr|pre|blockquote)>/gi, "\n")
    .replace(/<[^>]+>/g, " "),
)
  .replace(/[ \t]+/g, " ")
  .replace(/\n\s*\n+/g, "\n")
  .trim();

if (text.length < 1500) {
  console.error(`Only ${text.length} characters of article text found; the page may need JavaScript. Write this one by hand.`);
  process.exit(1);
}
const page = {
  url,
  title: meta(html, "og:title") || decode(html.match(/<title>([^<]*)/i)?.[1] ?? "").trim(),
  siteName: meta(html, "og:site_name"),
  author: meta(html, "author") || meta(html, "article:author"),
  published: meta(html, "article:published_time"),
};

// ---------- 2. Gọi Claude ----------
const Body = z.object({
  title: z.string().describe("Our own headline, not the original's. 50-75 characters."),
  // Độ dài chỉ ghi trong describe, không dùng .min()/.max(): SDK kiểm tra các giới hạn này phía client
  // và sẽ ném lỗi (mất cả bản nháp đã trả tiền) chỉ vì lệch vài ký tự. Lệch độ dài thì cảnh báo ở cuối để người duyệt sửa.
  metaTitle: z.string().describe("Short title for the <title> tag, at most 52 characters (the site appends ' | AISys')."),
  description: z.string().describe("Meta description, 120-155 characters."),
  intro: z.string().describe("2-3 sentences: what the original covers and why a business reader should care."),
  sections: z
    .array(z.object({ heading: z.string(), body: z.array(z.string()).describe("1-3 paragraphs") }))
    .describe("3 sections with the key facts, rewritten in our own words."),
  takeaway: z.array(z.string()).describe("2 paragraphs: what it means for businesses, AISys's view."),
});
const Draft = z.object({
  slug: z.string().describe("English kebab-case, 3-7 words, no dates"),
  topic: z.enum(TOPICS),
  source: z.object({
    name: z.string().describe("Publication name, e.g. 'GitHub Blog'"),
    title: z.string().describe("Original article title, verbatim"),
    author: z.string().describe("Author name(s) as given, or empty string"),
    date: z.string().describe("Original publish date YYYY-MM-DD"),
  }),
  en: Body,
  vi: Body,
});

const SYSTEM = `You write the AISys blog. AISys is an engineering company with four solutions:
- ai-agents (Enterprise AI Agents on the Nexa platform: agents, workflows, approvals, evals)
- software-factory (a role-based team of AI agents working in the client's GitHub, signed off by AISys engineers)
- ai-security (AI-driven pentesting with a human approving risky commands; red-teaming of chatbots and agents)
- ai-seo (an SEO agent working from Search Console data, writing through a quality gate)

Each post is a SUMMARY AND COMMENTARY on one third-party article. Rules:
1. Write entirely in your own words. Do not copy sentences or distinctive phrasing from the article. At most one direct quote, under 20 words, in quotation marks and attributed.
2. Use only facts stated in the article. Never invent numbers, names, dates or features. If the article is vague on something, say less rather than guess.
3. The sections explain what the article says; keep opinions for the takeaway.
4. The takeaway gives a practical view for business readers and may connect to the most relevant AISys solution in one sentence, without exaggerating what AISys does or claiming results.
5. Plain, confident, specific prose. No hype words, no em dashes, no bullet lists inside paragraphs.
6. "vi" is natural Vietnamese written for Vietnamese business readers (not a word-for-word translation); keep product and technical names in English where that is normal in Vietnam.
7. Total length per language roughly 450-650 words.`;

// đọc ANTHROPIC_API_KEY từ .env.local nếu có (không ghi đè biến môi trường sẵn có)
try {
  for (const line of fs.readFileSync(".env.local", "utf8").split("\n")) {
    const m = line.match(/^\s*(ANTHROPIC_[A-Z_]+)\s*=\s*"?([^"\n]*)"?\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
} catch {}

const client = new Anthropic();
const response = await client.messages
  .parse({
  model: "claude-opus-5-5",
  max_tokens: 16000,
  output_config: { effort: "high", format: zodOutputFormat(Draft) },
  system: SYSTEM,
  messages: [
    {
      role: "user",
      content: `Article metadata (may be incomplete): ${JSON.stringify(page)}
${topicArg ? `Use topic: ${topicArg}\n` : ""}
<article>
${text}
</article>`,
    },
  ],
  })
  .catch((err) => {
    if (err instanceof Anthropic.AuthenticationError || err?.name === "CredentialsError") {
      console.error("No valid Claude API credentials. Set ANTHROPIC_API_KEY (e.g. in .env.local) and try again.");
    } else if (err instanceof Anthropic.RateLimitError) {
      console.error("Rate limited by the Claude API; try again in a minute.");
    } else if (err instanceof Anthropic.APIError) {
      console.error(`Claude API error ${err.status}: ${err.message}`);
    } else {
      console.error(err);
    }
    process.exit(1);
  });

if (response.stop_reason === "refusal") {
  console.error("Claude declined this article:", response.stop_details?.explanation ?? "");
  process.exit(1);
}
const draft = response.parsed_output;
if (!draft) {
  console.error(`No valid draft returned (stop_reason: ${response.stop_reason}).`);
  process.exit(1);
}
// metaTitle rỗng thì bỏ đi, trang bài sẽ dùng title.
for (const l of ["en", "vi"]) if (!draft[l].metaTitle?.trim()) delete draft[l].metaTitle;

// ---------- 3. Lưu nháp ----------
fs.mkdirSync(OUT_DIR, { recursive: true });
const slug = draft.slug.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
const file = path.join(OUT_DIR, `${slug}.json`);
if (fs.existsSync(file)) {
  console.error(`${path.relative(process.cwd(), file)} already exists; not overwriting.`);
  process.exit(1);
}
const post = {
  slug,
  status: "draft",
  publishedAt: null,
  topic: draft.topic,
  // Người biên tập (phải trùng tên trong team ở trang About để có Person schema). Đổi nếu người khác duyệt bài.
  author: "Ly Vu",
  source: { ...draft.source, url, ...(draft.source.author ? {} : { author: undefined }) },
  en: draft.en,
  vi: draft.vi,
};
fs.writeFileSync(file, JSON.stringify(post, null, 2) + "\n");
console.log(`Draft saved: ${path.relative(process.cwd(), file)}`);
console.log(`Preview:     http://localhost:3000/blog/${slug}  (and /vi/blog/${slug})`);
for (const l of ["en", "vi"]) {
  const d = post[l].description.length;
  if (d < 120 || d > 155) console.warn(`Note: ${l} description is ${d} characters (target 120-155).`);
  const m = post[l].metaTitle?.length ?? 0;
  if (m < 1 || m > 52) console.warn(`Note: ${l} metaTitle is ${m} characters (target 1-52).`);
}
