import { Hero } from "@/components/Hero";
import { BentoProducts } from "@/components/BentoProducts";
import { HowItWorks } from "@/components/HowItWorks";
import { BlogPreview } from "@/components/BlogPreview";
import { FooterCTA } from "@/components/FooterCTA";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <BentoProducts />
      <HowItWorks />
      <BlogPreview />
      <FooterCTA />
    </main>
  );
}
