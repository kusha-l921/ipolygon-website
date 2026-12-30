import { PageHero } from "@/components/layout/PageHero";
import { DesigningStepsSection, MarketingStepsSection, SocialMediaSection } from "@/components/pages/ServiceSteps";
import type { Views } from "./shared";

export const marketingViews = {
  MarketingHeroSection: PageHero,
  MarketingStepsSection,
  SocialMediaSection,
} satisfies Partial<Views>;

export const designingViews = { DesigningHeroSection: PageHero, DesigningStepsSection } satisfies Partial<Views>;
