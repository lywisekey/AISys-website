import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { BentoProducts } from "@/components/BentoProducts";
import { HowItWorks } from "@/components/HowItWorks";
import { BlogPreview } from "@/components/BlogPreview";
import { SiteFooter } from "@/components/FooterCTA";
import { alternatesFor } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { pageTitles } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    title: { absolute: pageTitles.home[lang] },
    description: siteConfig.description[lang],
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
