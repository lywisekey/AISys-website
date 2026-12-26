import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = { title: "Blog" };

export default function Page() {
  return <PageShell eyebrow="Blog" title="Insights & Case Studies" description="Bài viết kỹ thuật về kiến trúc AI, bảo mật và kinh nghiệm triển khai thực tế." />;
}
