import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { BentoProducts } from "@/components/BentoProducts";
import { HowItWorks } from "@/components/HowItWorks";
import { BlogPreview } from "@/components/BlogPreview";
import { SiteFooter } from "@/components/FooterCTA";
import { alternatesFor } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    title: { absolute: pageMeta.home.title[lang] },
    description: pageMeta.home.description[lang],
    alternates: alternatesFor(lang, "/"),
  };
}

export default function HomePage() {
  return (
    <main>
      <Hero />
      <BentoProducts />
      <HowItWorks />
      <BlogPreview />
      <SiteFooter />
    </main>
  );
}
