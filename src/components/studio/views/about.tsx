import { AboutHeroSection } from "@/components/pages/AboutHeroSection";
import { AboutPlaceSection } from "@/components/pages/AboutPlaceSection";
import { AboutPrinciplesSection } from "@/components/pages/AboutPrinciplesSection";
import { AboutStatsSection } from "@/components/pages/AboutStatsSection";
import type { Views } from "./shared";

export const aboutViews = {
  AboutHeroSection,
  AboutStatsSection,
  AboutPrinciplesSection,
  AboutPlaceSection,
} satisfies Partial<Views>;
