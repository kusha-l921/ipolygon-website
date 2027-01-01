import { AboutSection } from "@/components/home/AboutSection";
import { ApproachSplitSection } from "@/components/home/ApproachSplitSection";
import { HeroSection } from "@/components/home/HeroSection";
import { RevolutionSection } from "@/components/home/RevolutionSection";
import { ServicesDeckSection } from "@/components/home/ServicesDeckSection";
import type { Views } from "./shared";

export const homeViews = {
  HeroSection,
  CardSwipeServicesSection: ServicesDeckSection,
  CircularRevolutionSection: RevolutionSection,
  AboutBentoSection: AboutSection,
  PinnedApproachSection: ApproachSplitSection,
} satisfies Partial<Views>;
