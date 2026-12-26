import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, FileLock2, Mail, MessagesSquare } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/ui/primitives";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Liên hệ",
  description: "Kể cho AISys nghe bài toán của bạn. Kỹ sư đọc trực tiếp và trả lời trong 24 giờ làm việc.",
};

const NEXT_STEPS = [
  { title: "Kỹ sư đọc yêu cầu", description: "Không qua sale. Người trả lời là kỹ sư sẽ làm dự án." },
  { title: "Trả lời trong 24 giờ làm việc", description: "Kèm câu hỏi làm rõ và đề xuất lịch một buổi 60 phút." },
  { title: "Buổi 60 phút, miễn phí", description: "Xem bài toán và dữ liệu bạn có, nói thẳng làm được hay không." },
];

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Liên hệ"
      title="Kể cho chúng tôi nghe bài toán của bạn"
      description="Vài dòng là đủ để bắt đầu. Kỹ sư AISys đọc trực tiếp và trả lời trong 24 giờ làm việc."
      align="center"
    >
      <div className="mx-auto mt-6 grid max-w-5xl gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <h2 className="text-lg font-semibold text-fg">Điều gì xảy ra sau khi bạn gửi</h2>
          <ol className="mt-5 space-y-5">
            {NEXT_STEPS.map((s, i) => (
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
              <Clock className="size-4 shrink-0 text-subtle" /> Phản hồi trong 24 giờ làm việc
            </li>
            <li className="flex items-center gap-3">
              <FileLock2 className="size-4 shrink-0 text-subtle" /> Ký NDA trước khi trao đổi chi tiết
            </li>
            <li className="flex items-center gap-3">
              <MessagesSquare className="size-4 shrink-0 text-subtle" /> Trao đổi bằng tiếng Việt hoặc tiếng Anh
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
