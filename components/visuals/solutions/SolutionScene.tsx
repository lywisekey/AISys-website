"use client";

import type { ProductSlug } from "@/lib/site";
import { AgentsScene } from "./AgentsScene";
import { FactoryScene } from "./FactoryScene";
import { SecurityScene } from "./SecurityScene";
import { SeoScene } from "./SeoScene";

const SCENES: Record<ProductSlug, (p: { tint: string }) => React.ReactElement> = {
  "ai-agents": AgentsScene,
  "software-factory": FactoryScene,
  "ai-security": SecurityScene,
  "ai-seo": SeoScene,
};

/** Cảnh mô phỏng động cho từng trụ cột (dữ liệu minh hoạ, không phải dữ liệu khách hàng). */
export function SolutionScene({ slug, tint }: { slug: ProductSlug; tint: string }) {
  const Scene = SCENES[slug];
  return <Scene tint={tint} />;
}
