import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, FileLock2, Mail, MapPin, MessagesSquare, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/ui/primitives";
import { alternatesFor } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { crumbNames } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { routes, siteConfig } from "@/lib/site";

const T = {
  en: {
    eyebrow: "Contact",
    title: "Tell us about your problem",
    description: "A few lines are enough to start. AISys engineers read every request and reply within 24 business hours.",
    next: "What happens after you send it",
    steps: [
      { title: "An engineer reads your request", description: "No sales in between. The person who replies is the engineer who'd do the work." },
      { title: "A reply within 24 business hours", description: "With clarifying questions and a proposed time for a 60-minute call." },
      { title: "A free 60-minute call", description: "We look at your problem and the data you have, and tell you straight whether we can do it." },
    ],
    reply: "Reply within 24 business hours",
    nda: "NDA signed before detailed discussions",
    languages: "We work in English or Vietnamese",
  },
  vi: {
    eyebrow: "Liên hệ",
    title: "Kể cho chúng tôi nghe bài toán của bạn",
    description: "Vài dòng là đủ để bắt đầu. Kỹ sư AISys đọc trực tiếp và trả lời trong 24 giờ làm việc.",
    next: "Điều gì xảy ra sau khi bạn gửi",
    steps: [
      { title: "Kỹ sư đọc yêu cầu", description: "Không qua sale. Người trả lời là kỹ sư sẽ làm dự án." },
      { title: "Trả lời trong 24 giờ làm việc", description: "Kèm câu hỏi làm rõ và đề xuất lịch một buổi 60 phút." },
      { title: "Buổi 60 phút, miễn phí", description: "Xem bài toán và dữ liệu bạn có, nói thẳng làm được hay không." },
    ],
    reply: "Phản hồi trong 24 giờ làm việc",
    nda: "Ký NDA trước khi trao đổi chi tiết",
    languages: "Trao đổi bằng tiếng Việt hoặc tiếng Anh",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return { title: { absolute: pageMeta.contact.title[lang] }, description: pageMeta.contact.description[lang], alternates: alternatesFor(lang, routes.contact) };
}

export default async function ContactPage() {
  const lang = await getLang();
  const t = T[lang];
  return (
    <PageShell
      eyebrow={t.eyebrow}
      title={t.title}
      description={t.description}
      align="center"
      crumbs={[{ name: crumbNames.contact[lang], path: routes.contact }]}
    >
      <div className="mx-auto mt-6 grid max-w-5xl gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <h2 className="text-lg font-semibold text-fg">{t.next}</h2>
          <ol className="mt-5 space-y-5">
            {t.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-line font-mono text-xs text-fg">{i + 1}</span>
                <div>
                  <p className="font-medium text-fg">{s.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{s.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <ul className="mt-10 space-y-3 border-t border-line pt-8 text-sm text-muted">
            <li className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-subtle" />
              <a href={`mailto:${siteConfig.contactEmail}`} className="text-fg hover:underline">
                {siteConfig.contactEmail}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-subtle" />
              <a href={`tel:${siteConfig.phone.tel}`} className="text-fg hover:underline">
                {siteConfig.phone.display}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-subtle" />
              <span>
                {siteConfig.name}, {siteConfig.address.display[lang]}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="size-4 shrink-0 text-subtle" /> {t.reply}
            </li>
            <li className="flex items-center gap-3">
              <FileLock2 className="size-4 shrink-0 text-subtle" /> {t.nda}
            </li>
            <li className="flex items-center gap-3">
              <MessagesSquare className="size-4 shrink-0 text-subtle" /> {t.languages}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.06} className="order-1 rounded-2xl border border-line bg-surface p-5 sm:p-8 lg:order-2">
          <Suspense fallback={<div className="h-[520px]" />}>
            <ContactForm />
          </Suspense>
        </Reveal>
      </div>
    </PageShell>
  );
}
