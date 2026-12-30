import { PageHero } from "@/components/layout/PageHero";
import { AboutStatsSection } from "@/components/pages/AboutStatsSection";
import { AboutStorySection } from "@/components/pages/AboutStorySection";
import type { Views } from "./shared";

export const aboutViews = {
  AboutHeroSection: PageHero,
  AboutStorySection,
  AboutStatsSection,
} satisfies Partial<Views>;
