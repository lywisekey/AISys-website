import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MediaCard } from "@/components/ui/MediaCard";
import { Container, Reveal, SectionHeading } from "@/components/ui/primitives";
import { work } from "@/lib/media";
import { routes } from "@/lib/site";

/** Trưng bày giao diện các hệ thống AISys xây dựng (ảnh thật của công ty). */
export function Showcase() {
  return (
    <section id="work" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Our work"
          title="AI Agents trong vận hành thực tế"
          description="Vision Agent kiểm tra chất lượng trên dây chuyền, Document Agent xử lý chứng từ — xây trên Software Factory, kiểm định bởi AI Security, chạy trong quy trình thật hằng ngày."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          <Reveal className="flex">
            <MediaCard media={work.aoi} aspect="16 / 10" sizes="(min-width: 768px) 50vw, 100vw" className="w-full" />
          </Reveal>
          <Reveal delay={0.08} className="flex">
            <MediaCard media={work.inspection} aspect="16 / 10" sizes="(min-width: 768px) 50vw, 100vw" className="w-full" />
          </Reveal>
          <Reveal className="flex">
            <MediaCard media={work.video} aspect="16 / 10" sizes="(min-width: 768px) 50vw, 100vw" className="w-full" />
          </Reveal>
          <Reveal delay={0.08} className="flex">
            <MediaCard media={work.document} aspect="16 / 10" sizes="(min-width: 768px) 50vw, 100vw" className="w-full" />
          </Reveal>
        </div>

        <Reveal className="mt-8 flex justify-center">
          <Link href={routes.solution("ai-agents")} className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg">
            Xem chi tiết AI Agents <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
